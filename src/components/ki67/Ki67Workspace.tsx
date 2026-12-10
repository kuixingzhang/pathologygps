"use client";

import { useEffect, useRef, useState } from "react";
import type { TumorROI, Point, Ki67Nucleus } from "./types";

import { detectKi67Nuclei, defaultDetectionParameters } from "./detection";

import type { DetectionParameters } from "./detection";

import { calculateKi67 } from "./counting";

function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;

    const intersect =
      yi > point.y !== yj > point.y &&
      point.x < ((xj - xi) * (point.y - yi)) / (yj - yi + 0.000001) + xi;

    if (intersect) {
      inside = !inside;
    }
  }

  return inside;
}

export default function Ki67Workspace() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [rois, setRois] = useState<TumorROI[]>([]);

  // AI-detected nuclei
  const [nuclei, setNuclei] = useState<Ki67Nucleus[]>([]);

  // Detection and classification parameters
  const [parameters, setParameters] = useState<DetectionParameters>({
    ...defaultDetectionParameters,
  });

  // Reclassify AI labels when the positive threshold changes.
  // Preserve nuclei that have been manually classified.
  useEffect(() => {
    setNuclei((previous) =>
      previous.map((nucleus) => {
        const newAILabel =
          nucleus.dabScore >= parameters.positiveThreshold
            ? "positive"
            : "negative";

        const wasManuallyChanged = nucleus.finalLabel !== nucleus.aiLabel;

        return {
          ...nucleus,
          aiLabel: newAILabel,
          finalLabel: wasManuallyChanged ? nucleus.finalLabel : newAILabel,
        };
      }),
    );
  }, [parameters.positiveThreshold]);

  const [detectionStatus, setDetectionStatus] = useState(
    "No nuclei detected yet.",
  );

  // Current Ki-67 counts
  const counts = calculateKi67(nuclei);
  const [drawing, setDrawing] = useState(false);
  const [pendingPoints, setPendingPoints] = useState<Point[]>([]);

  // Manual nucleus addition mode
  const [addingNucleus, setAddingNucleus] = useState(false);

  const [selectedROIId, setSelectedROIId] = useState<string | null>(null);

  const [selectedVertexIndex, setSelectedVertexIndex] = useState<number | null>(
    null,
  );

  const [draggingVertex, setDraggingVertex] = useState(false);

  const [history, setHistory] = useState<TumorROI[][]>([]);

  // Upload local image
  function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const url = URL.createObjectURL(file);
    setImageUrl(url);

    const img = new Image();

    img.onload = () => {
      setImage(img);
      setRois([]);
      setNuclei([]);
      setDetectionStatus("Image changed. Run detection again.");
      setPendingPoints([]);
      setDrawing(false);
      setSelectedROIId(null);
      setSelectedVertexIndex(null);
      setHistory([]);
    };

    img.onerror = () => {
      alert("Unable to load image.");
      URL.revokeObjectURL(url);
    };

    img.src = url;
  }

  // Release image URL
  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  // Draw image, ROIs and vertices
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !image) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(image, 0, 0);

    // Draw detected nuclei
    nuclei.forEach((nucleus) => {
      if (nucleus.polygon.length < 3) return;

      ctx.beginPath();

      ctx.moveTo(nucleus.polygon[0].x, nucleus.polygon[0].y);

      nucleus.polygon.slice(1).forEach((point) => {
        ctx.lineTo(point.x, point.y);
      });

      ctx.closePath();

      let color = nucleus.finalLabel === "positive" ? "#00c853" : "#2196f3";

      if (nucleus.excluded) {
        color = "#999999";
      }

      ctx.fillStyle = nucleus.excluded
        ? "rgba(150,150,150,0.12)"
        : nucleus.finalLabel === "positive"
          ? "rgba(0,200,83,0.22)"
          : "rgba(33,150,243,0.18)";

      ctx.fill();

      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, canvas.width / 700);
      ctx.stroke();
    });

    const lineWidth = Math.max(2, canvas.width / 500);
    const vertexRadius = Math.max(5, canvas.width / 200);

    rois.forEach((roi, index) => {
      if (roi.points.length < 3) return;

      ctx.beginPath();
      ctx.moveTo(roi.points[0].x, roi.points[0].y);

      roi.points.slice(1).forEach((point) => {
        ctx.lineTo(point.x, point.y);
      });

      ctx.closePath();

      ctx.fillStyle = roi.included
        ? "rgba(0, 180, 80, 0.18)"
        : "rgba(150, 150, 150, 0.15)";

      ctx.fill();

      ctx.strokeStyle =
        roi.id === selectedROIId
          ? "#2563eb"
          : roi.included
            ? "#00b450"
            : "#999999";

      ctx.lineWidth = lineWidth;
      ctx.stroke();

      // ROI label
      ctx.fillStyle = "#ffffff";
      ctx.font = `${Math.max(16, canvas.width / 80)}px Arial`;

      ctx.fillText(`ROI ${index + 1}`, roi.points[0].x, roi.points[0].y);

      // Show editable vertices for selected ROI
      if (roi.id === selectedROIId) {
        roi.points.forEach((point, vertexIndex) => {
          ctx.beginPath();

          ctx.arc(point.x, point.y, vertexRadius, 0, Math.PI * 2);

          ctx.fillStyle =
            vertexIndex === selectedVertexIndex ? "#ff9800" : "#ffffff";

          ctx.fill();

          ctx.strokeStyle = "#2563eb";
          ctx.lineWidth = lineWidth;
          ctx.stroke();
        });
      }
    });

    // Draw polygon being created
    if (drawing && pendingPoints.length > 0) {
      ctx.beginPath();

      ctx.moveTo(pendingPoints[0].x, pendingPoints[0].y);

      pendingPoints.slice(1).forEach((point) => {
        ctx.lineTo(point.x, point.y);
      });

      ctx.strokeStyle = "#ff9800";
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      pendingPoints.forEach((point) => {
        ctx.beginPath();

        ctx.arc(point.x, point.y, vertexRadius, 0, Math.PI * 2);

        ctx.fillStyle = "#ff9800";
        ctx.fill();
      });
    }
  }, [
    image,
    rois,
    nuclei,
    drawing,
    pendingPoints,
    selectedROIId,
    selectedVertexIndex,
  ]);

  // Start a new ROI
  function startDrawing() {
    setPendingPoints([]);
    setDrawing(true);
    setSelectedROIId(null);
    setSelectedVertexIndex(null);
  }

  // Add a nucleus manually
  function addManualNucleus(point: Point) {
    if (!image) return;

    const roiIds = rois
      .filter(
        (roi) =>
          roi.included &&
          roi.points.length >= 3 &&
          pointInPolygon(point, roi.points),
      )
      .map((roi) => roi.id);

    if (roiIds.length === 0) {
      setDetectionStatus("Please add nuclei inside an included tumor ROI.");
      return;
    }

    // Approximate nucleus radius in image pixels
    const radius = Math.max(4, Math.min(14, image.naturalWidth / 150));

    const polygon: Point[] = [];

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;

      polygon.push({
        x: point.x + Math.cos(angle) * radius,
        y: point.y + Math.sin(angle) * radius,
      });
    }

    const nucleus: Ki67Nucleus = {
      id: `manual-nucleus-${crypto.randomUUID()}`,
      polygon,

      // Default manually added nuclei to negative
      aiLabel: "negative",
      finalLabel: "negative",

      dabScore: Math.max(0, parameters.positiveThreshold - 0.01),

      hematoxylinScore: 0,
      area: Math.PI * radius * radius,

      positiveConfidence: 0,
      negativeConfidence: 1,
      reviewed: false,

      excluded: false,
      roiIds,
    };

    setNuclei((previous) => [...previous, nucleus]);

    setDetectionStatus(
      "Manual nucleus added. Double-click it to change its classification.",
    );
  }

  // Run local nucleus detection
  function runDetection() {
    if (!image) {
      alert("Please upload an image first.");
      return;
    }

    const includedROIs = rois.filter(
      (roi) => roi.included && roi.points.length >= 3,
    );

    if (includedROIs.length === 0) {
      alert("Please draw and include at least one tumor ROI.");
      return;
    }

    try {
      setDetectionStatus("Detecting nuclei...");

      const detectedNuclei = detectKi67Nuclei(image, includedROIs, parameters);

      setNuclei(detectedNuclei);

      setDetectionStatus(
        `Detection completed: ${detectedNuclei.length} candidate nuclei.`,
      );
    } catch (error) {
      console.error("Ki-67 detection failed:", error);

      setDetectionStatus("Detection failed. Please check the console.");
    }
  }

  // Convert screen coordinates to image coordinates
  function getImagePoint(
    event: React.PointerEvent<HTMLCanvasElement>,
  ): Point | null {
    const canvas = canvasRef.current;

    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),

      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  // Add ROI points or review nuclei
  function handleCanvasClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const point: Point = {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),

      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };

    // ROI drawing mode
    if (drawing) {
      setPendingPoints((previous) => [...previous, point]);

      return;
    }

    // Manual nucleus addition mode
    if (addingNucleus) {
      addManualNucleus(point);
      return;
    }

    // Nucleus review mode
    const tolerance = 15 * (canvas.width / rect.width);

    let nearestId: string | null = null;
    let nearestDistance = tolerance;

    nuclei.forEach((nucleus) => {
      const center = nucleus.polygon.reduce(
        (sum, vertex) => ({
          x: sum.x + vertex.x / nucleus.polygon.length,
          y: sum.y + vertex.y / nucleus.polygon.length,
        }),
        { x: 0, y: 0 },
      );

      const distance = Math.hypot(center.x - point.x, center.y - point.y);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestId = nucleus.id;
      }
    });

    if (nearestId) {
      setNuclei((previous) =>
        previous.map((nucleus) =>
          nucleus.id === nearestId
            ? {
                ...nucleus,
                excluded: !nucleus.excluded,
              }
            : nucleus,
        ),
      );
    }
  }

  // Find nearest vertex
  function findNearestVertex(point: Point, roi: TumorROI): number | null {
    const canvas = canvasRef.current;

    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    const tolerance = 12 * (canvas.width / rect.width);

    let nearestIndex: number | null = null;
    let nearestDistance = tolerance;

    roi.points.forEach((vertex, index) => {
      const distance = Math.hypot(vertex.x - point.x, vertex.y - point.y);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    return nearestIndex;
  }

  // Find nearest polygon edge
  function findNearestEdge(point: Point, roi: TumorROI): number | null {
    const canvas = canvasRef.current;

    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    const tolerance = 10 * (canvas.width / rect.width);

    let nearestEdge: number | null = null;
    let nearestDistance = tolerance;

    const points = roi.points;

    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      const b = points[(i + 1) % points.length];

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      const lengthSquared = dx * dx + dy * dy;

      if (lengthSquared === 0) continue;

      let t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared;

      t = Math.max(0, Math.min(1, t));

      const projectedX = a.x + t * dx;
      const projectedY = a.y + t * dy;

      const distance = Math.hypot(point.x - projectedX, point.y - projectedY);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestEdge = i;
      }
    }

    return nearestEdge;
  }

  // Select and drag a vertex
  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (drawing) return;

    const point = getImagePoint(event);

    if (!point) return;

    for (const roi of rois) {
      const vertexIndex = findNearestVertex(point, roi);

      if (vertexIndex !== null) {
        setSelectedROIId(roi.id);
        setSelectedVertexIndex(vertexIndex);
        setDraggingVertex(true);

        event.currentTarget.setPointerCapture(event.pointerId);

        return;
      }
    }

    // Click elsewhere: deselect vertex
    setSelectedVertexIndex(null);
  }

  // Drag vertex
  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingVertex) return;

    if (selectedROIId === null || selectedVertexIndex === null) {
      return;
    }

    const point = getImagePoint(event);

    if (!point) return;

    setRois((previous) =>
      previous.map((roi) => {
        if (roi.id !== selectedROIId) {
          return roi;
        }

        const updatedPoints = [...roi.points];

        updatedPoints[selectedVertexIndex] = point;

        return {
          ...roi,
          points: updatedPoints,
        };
      }),
    );
  }

  // Finish dragging
  function handlePointerUp(event: React.PointerEvent<HTMLCanvasElement>) {
    setDraggingVertex(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  // Double click edge to insert vertex
  function handleDoubleClick(event: React.MouseEvent<HTMLCanvasElement>) {
    if (drawing || addingNucleus) return;

    const canvas = canvasRef.current;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const point: Point = {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),

      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };

    // Double-click a nucleus to toggle positive / negative
    const tolerance = 22 * (canvas.width / rect.width);

    let nearestNucleusId: string | null = null;
    let nearestDistance = tolerance;

    nuclei.forEach((nucleus) => {
      if (nucleus.polygon.length === 0) return;

      const center = nucleus.polygon.reduce(
        (sum, vertex) => ({
          x: sum.x + vertex.x / nucleus.polygon.length,
          y: sum.y + vertex.y / nucleus.polygon.length,
        }),
        { x: 0, y: 0 },
      );

      const distance = Math.hypot(center.x - point.x, center.y - point.y);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestNucleusId = nucleus.id;
      }
    });

    if (nearestNucleusId) {
      setNuclei((previous) =>
        previous.map((nucleus) => {
          if (nucleus.id !== nearestNucleusId) {
            return nucleus;
          }

          const newLabel =
            nucleus.finalLabel === "positive" ? "negative" : "positive";

          return {
            ...nucleus,
            finalLabel: newLabel,
          };
        }),
      );

      setDetectionStatus("Nucleus classification manually changed.");

      return;
    }

    for (const roi of rois) {
      const edgeIndex = findNearestEdge(point, roi);

      if (edgeIndex === null) continue;

      const updatedPoints = [...roi.points];

      updatedPoints.splice(edgeIndex + 1, 0, point);

      setRois((previous) =>
        previous.map((item) =>
          item.id === roi.id
            ? {
                ...item,
                points: updatedPoints,
              }
            : item,
        ),
      );

      setSelectedROIId(roi.id);
      setSelectedVertexIndex(edgeIndex + 1);

      return;
    }
  }

  // Finish ROI
  function finishROI() {
    if (pendingPoints.length < 3) {
      alert("An ROI requires at least 3 points.");
      return;
    }

    const newROI: TumorROI = {
      id: crypto.randomUUID(),
      name: `Tumor region ${rois.length + 1}`,
      points: pendingPoints,
      included: true,
    };

    setRois((previous) => [...previous, newROI]);

    setSelectedROIId(newROI.id);
    setSelectedVertexIndex(null);

    setPendingPoints([]);
    setDrawing(false);
  }

  // Cancel drawing
  function cancelDrawing() {
    setPendingPoints([]);
    setDrawing(false);
  }

  // Delete selected vertex
  function deleteSelectedVertex() {
    if (selectedROIId === null || selectedVertexIndex === null) {
      return;
    }

    const roi = rois.find((item) => item.id === selectedROIId);

    if (!roi) return;

    if (roi.points.length <= 3) {
      alert("An ROI must have at least 3 vertices.");
      return;
    }

    setRois((previous) =>
      previous.map((item) =>
        item.id === selectedROIId
          ? {
              ...item,
              points: item.points.filter(
                (_, index) => index !== selectedVertexIndex,
              ),
            }
          : item,
      ),
    );

    setSelectedVertexIndex(null);
  }

  // Delete entire ROI
  function deleteROI(id: string) {
    setRois((previous) => previous.filter((roi) => roi.id !== id));

    if (selectedROIId === id) {
      setSelectedROIId(null);
      setSelectedVertexIndex(null);
    }
  }

  // Include / exclude ROI
  function toggleROI(id: string) {
    setRois((previous) =>
      previous.map((roi) =>
        roi.id === id
          ? {
              ...roi,
              included: !roi.included,
            }
          : roi,
      ),
    );
  }

  // Select ROI from list
  function selectROI(id: string) {
    setSelectedROIId(id);
    setSelectedVertexIndex(null);
    setDrawing(false);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Ki-67 Counting Tool</h1>

      {/* Image upload */}
      <div className="rounded-lg border p-4">
        <label className="block font-medium mb-2">Upload Ki-67 Image</label>

        <input type="file" accept="image/*" onChange={handleImageUpload} />

        <p className="text-sm text-gray-500 mt-2">
          Image processing is performed locally in the browser.
        </p>
      </div>

      {/* Toolbar */}
      {image && (
        <div className="flex flex-wrap gap-3">
          {!drawing ? (
            <button
              onClick={startDrawing}
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Draw ROI
            </button>
          ) : (
            <>
              <button
                onClick={finishROI}
                className="rounded bg-green-600 px-4 py-2 text-white"
              >
                Finish ROI
              </button>

              <button
                onClick={cancelDrawing}
                className="rounded border px-4 py-2"
              >
                Cancel
              </button>
              {addingNucleus && (
                <p className="w-full text-sm font-medium text-purple-700">
                  Add Nucleus mode: Click the center of each missed nucleus.
                  Click Add Nucleus again to exit.
                </p>
              )}
            </>
          )}

          <button
            onClick={() => {
              setAddingNucleus((previous) => !previous);
              setDrawing(false);
              setPendingPoints([]);
              setSelectedROIId(null);
              setSelectedVertexIndex(null);
            }}
            className={`rounded px-4 py-2 text-white ${
              addingNucleus ? "bg-orange-600" : "bg-purple-600"
            }`}
          >
            {addingNucleus ? "Adding Nuclei: ON" : "Add Nucleus"}
          </button>

          <button
            onClick={deleteSelectedVertex}
            disabled={selectedROIId === null || selectedVertexIndex === null}
            className="rounded border px-4 py-2 disabled:opacity-40"
          >
            Delete Vertex
          </button>
        </div>
      )}

      {/* Detection controls */}
      {image && (
        <div className="space-y-4 rounded-lg border bg-white p-4">
          <h2 className="font-semibold">Nucleus Detection</h2>

          <button
            onClick={runDetection}
            disabled={drawing || !rois.some((roi) => roi.included)}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-40"
          >
            Run Detection
          </button>

          <div>
            <label className="mb-2 block text-sm font-medium">
              DAB Detection Threshold: {parameters.dabThreshold}
            </label>

            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={parameters.dabThreshold.toFixed(2)}
              onChange={(event) =>
                setParameters((previous) => ({
                  ...previous,
                  dabThreshold: Number(event.target.value),
                }))
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Positive Classification Threshold:{" "}
              {parameters.positiveThreshold.toFixed(2)}
            </label>

            <input
              type="range"
              min={0.05}
              max={0.8}
              step={0.01}
              value={parameters.positiveThreshold}
              onChange={(event) =>
                setParameters((previous) => ({
                  ...previous,
                  positiveThreshold: Number(event.target.value),
                }))
              }
              className="w-full"
            />
          </div>

          <p className="text-sm text-gray-500">{detectionStatus}</p>

          <p className="text-xs text-gray-500">
            After changing thresholds, click Run Detection to update the
            classification.
          </p>
        </div>
      )}

      {/* Canvas */}
      {image && (
        <div className="rounded-lg border p-2">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            onDoubleClick={handleDoubleClick}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-auto cursor-crosshair touch-none"
          />
        </div>
      )}

      {/* ROI list */}
      <div className="rounded-lg border p-4">
        <h2 className="font-semibold mb-3">Tumor Regions ({rois.length})</h2>

        {rois.length === 0 && (
          <p className="text-sm text-gray-500">
            Upload an image and draw your first tumor ROI.
          </p>
        )}

        <div className="space-y-3">
          {rois.map((roi, index) => (
            <div
              key={roi.id}
              className={`flex items-center justify-between gap-3 rounded border p-3 ${
                roi.id === selectedROIId ? "border-blue-500 bg-blue-50" : ""
              }`}
            >
              <button onClick={() => selectROI(roi.id)} className="text-left">
                <p className="font-medium">ROI {index + 1}</p>

                <p className="text-sm text-gray-500">
                  {roi.points.length} vertices
                </p>
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => toggleROI(roi.id)}
                  className="rounded border px-3 py-1"
                >
                  {roi.included ? "Included" : "Excluded"}
                </button>

                <button
                  onClick={() => deleteROI(roi.id)}
                  className="rounded border px-3 py-1 text-red-600"
                >
                  Delete ROI
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ki-67 results */}
      {nuclei.length > 0 && (
        <div className="rounded-lg border bg-white p-4">
          <h2 className="mb-4 font-semibold">Ki-67 Results</h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-lg bg-green-50 p-3">
              <p className="text-sm text-gray-600">Positive</p>
              <p className="text-2xl font-bold text-green-700">
                {counts.positive}
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-3">
              <p className="text-sm text-gray-600">Negative</p>
              <p className="text-2xl font-bold text-blue-700">
                {counts.negative}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3">
              <p className="text-sm text-gray-600">Excluded</p>
              <p className="text-2xl font-bold">{counts.excluded}</p>
            </div>

            <div className="rounded-lg bg-indigo-50 p-3">
              <p className="text-sm text-gray-600">Ki-67 Index</p>
              <p className="text-2xl font-bold text-indigo-700">
                {counts.index === null ? "—" : `${counts.index.toFixed(1)}%`}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Numerator: {counts.numerator} positive tumor nuclei / Denominator:{" "}
            {counts.denominator} included tumor nuclei
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Click a detected nucleus to exclude or include it.
          </p>
        </div>
      )}

      <p className="text-sm text-gray-500">
        Tip: Select an ROI to edit its vertices. Drag a vertex to move it.
        Double-click an edge to add a vertex. Select a vertex and click Delete
        Vertex to remove it. Click a nucleus to exclude or include it.
        Double-click a nucleus to change positive/negative classification. Use
        Add Nucleus to manually add missed nuclei.
      </p>
    </div>
  );
}
