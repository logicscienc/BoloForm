import React, { useRef, useState, useEffect } from "react";
import Draggable from "react-draggable";
import { MdOutlineModeEdit } from "react-icons/md";
const DraggableField = ({
  field,
  onUpdate,
  canvasWidth,
  canvasHeight,
  viewportScale,
  onRemove,
  onEdit,
}) => {
  const nodeRef = useRef(null);
  const [isSelected, setIsSelected] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeCorner, setResizeCorner] = useState(null);

  const {
    id,
    type,
    leftPercent = 0,
    topPercent = 0,
    widthPercent = 0.2,
    heightPercent = 0.08,
  } = field;

  const leftPx = leftPercent * canvasWidth;
  const topPx = topPercent * canvasHeight;
  const widthPx = widthPercent * canvasWidth;
  const heightPx = heightPercent * canvasHeight;

  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!nodeRef.current) return;
      if (!nodeRef.current.contains(e.target)) {
        setIsSelected(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const startResize = (e, corner) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeCorner(corner);
  };

  const handleStop = (e, data) => {
    const x = Math.max(0, Math.min(data.x, canvasWidth - widthPx));
    const y = Math.max(0, Math.min(data.y, canvasHeight - heightPx));

    onUpdate(id, {
      leftPercent: x / canvasWidth,
      topPercent: y / canvasHeight,
      widthPercent,
      heightPercent,
    });
  };

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e) => {
      const rect = nodeRef.current.getBoundingClientRect();
      let newWidthPx = widthPx;
      let newHeightPx = heightPx;
      let newLeftPx = leftPx;
      let newTopPx = topPx;

      const deltaX = e.clientX - rect.left;
const deltaY = e.clientY - rect.top;


      if (resizeCorner.includes("right")) newWidthPx = Math.min(Math.max(20, deltaX), canvasWidth - leftPx);
      if (resizeCorner.includes("bottom")) newHeightPx = Math.min(Math.max(20, deltaY), canvasHeight - topPx);
      if (resizeCorner.includes("left")) {
        const rectRight = rect.right ;
        newWidthPx = Math.min(Math.max(20, rectRight - e.clientX / viewportScale), canvasWidth);
        newLeftPx = Math.min(Math.max(0, leftPx + (widthPx - newWidthPx)), leftPx + widthPx - 20);
      }
      if (resizeCorner.includes("top")) {
        const rectBottom = rect.bottom ;
        newHeightPx = Math.min(Math.max(20, rectBottom - e.clientY / viewportScale), canvasHeight);
        newTopPx = Math.min(Math.max(0, topPx + (heightPx - newHeightPx)), topPx + heightPx - 20);
      }

      onUpdate(id, {
        leftPercent: newLeftPx / canvasWidth,
        topPercent: newTopPx / canvasHeight,
        widthPercent: newWidthPx / canvasWidth,
        heightPercent: newHeightPx / canvasHeight,
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      setResizeCorner(null);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    isResizing,
    resizeCorner,
    widthPx,
    heightPx,
    leftPx,
    topPx,
    canvasWidth,
    canvasHeight,
    id,
    onUpdate,
    viewportScale,
  ]);

  const renderField = () => {
    const commonStyle = { width: widthPx, height: heightPx, minWidth: 20, minHeight: 20 };

    switch (type) {
      case "signature":
        return <div style={commonStyle} className="border-2 border-blue-500 rounded bg-blue-50 flex items-center justify-center text-blue-600 text-sm font-medium">Signature</div>;
      case "text":
        return <div style={commonStyle} className="border border-gray-400 rounded bg-white flex items-center px-2 text-gray-700 text-sm">Text Field</div>;
      case "date":
        return <div style={commonStyle} className="border border-purple-500 bg-purple-50 rounded flex items-center justify-center text-purple-600 text-sm">Date</div>;
      case "radio":
        return <div style={commonStyle} className="flex items-center justify-center"><div className="w-4 h-4 rounded-full border-2 border-red-500 flex-shrink-0" /></div>;
      case "image":
        return <div style={commonStyle} className="border-2 border-yellow-500 rounded bg-yellow-50 flex items-center justify-center text-yellow-600 text-sm">Image</div>;
      default:
        return null;
    }
  };

  return (
    <Draggable nodeRef={nodeRef} position={{ x: leftPx, y: topPx }} bounds="parent" onStop={handleStop}>
      <div ref={nodeRef} className="absolute cursor-move pointer-events-auto" onMouseDownCapture={() => setIsSelected(true)}>
        <div className="relative">
          {renderField()}

          {isSelected && (
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs cursor-pointer z-30" onClick={() => onRemove(id)}>✕</div>
          )}

           {isSelected && (
            <div
              className="absolute -top-3 -right-10 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs cursor-pointer z-30"
               onClick={() => {
    console.log("Clicked edit for id:", field.id);
    onEdit(field.id);
  }}
            >
              <MdOutlineModeEdit size={14} />
            </div>
          )}

          {isSelected && (
            <>
              <div className="resize-handle top-left z-20" onMouseDown={(e) => startResize(e, "top-left")} />
              <div className="resize-handle top-right z-20" onMouseDown={(e) => startResize(e, "top-right")} />
              <div className="resize-handle bottom-left z-20" onMouseDown={(e) => startResize(e, "bottom-left")} />
              <div className="resize-handle bottom-right z-20" onMouseDown={(e) => startResize(e, "bottom-right")} />
            </>
          )}
        </div>
      </div>
    </Draggable>
  );
};

export default DraggableField;













