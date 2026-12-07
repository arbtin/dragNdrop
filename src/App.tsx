import { useState, type DragEvent, type SetStateAction} from "react";

const TEST_ITEMS = [
  {id: "item-1", label: "Task A", container: "left"},
  {id: "item-2", label: "Task B", container: "left"},
  {id: "item-3", label: "Task C", container: "right"},
];

export default function App() {
  const [items, setItems] = useState(TEST_ITEMS);
  const [draggedId, setDraggedId] = useState(null);
  const [activeDropZone, setActiveDropZone] = useState(null);

  function handleDragStart(e: DragEvent<HTMLDivElement>, id: string | SetStateAction<null>) {
    setDraggedId(id);
    // Optional: required by some browsers for drag operations
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>, zone: string | SetStateAction<null>) {
    e.preventDefault(); // Required to allow dropping
    e.dataTransfer.dropEffect = "move";
    if (activeDropZone !== zone) {
      setActiveDropZone(zone);
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>, targetContainer: string) {
    e.preventDefault();
    const id = draggedId ?? e.dataTransfer.getData("text/plain");
    if (!id) return;

    setItems((prev) =>
        prev.map((item) =>
            item.id === id ? { ...item, container: targetContainer } : item
        )
    );
    setDraggedId(null);
    setActiveDropZone(null);
  }

  function handleDragEnd() {
    setDraggedId(null);
    setActiveDropZone(null);
  }

  return (
      <>
      <div style={{ display: "flex", gap: "1rem" }}>
        {["left", "right"].map((zone) => {
          const zoneItems = items.filter((item) => item.container === zone);
          const isOver = activeDropZone === zone;

          return (
              <div
                  key={zone}
                  onDragOver={(e) => handleDragOver(e, zone)}
                  onDragLeave={() => setActiveDropZone(null)}
                  onDrop={(e) => handleDrop(e, zone)}
                  style={{
                    flex: 1,
                    minHeight: "200px",
                    padding: "0.75rem",
                    border: isOver ? "2px dashed #2563eb" : "1px solid #cbd5e1",
                    borderRadius: "8px",
                  }}
                  className={"card"}
              >
                <h3>{zone === "left" ? "To Do" : "Done"}</h3>
                {zoneItems.map((item) => (
                    <div
                        key={item.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, item.id)}
                        onDragEnd={handleDragEnd}
                        style={{
                          padding: "0.5rem 0.75rem",
                          marginBottom: "0.5rem",
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          borderRadius: "6px",
                          cursor: "grab",
                          opacity: draggedId === item.id ? 0.5 : 1,
                        }}
                    >
                      {item.label}
                    </div>
                ))}
              </div>
          );
        })}
      </div>
  <div>
    <h3>Live State Output</h3>
    <pre
        style={{
          backgroundColor: '#1e1e1e',
          color: '#4ade80',
          padding: '16px',
          borderRadius: '6px',
          overflowX: 'auto',
        }}
    >
          {JSON.stringify({ draggedId, items }, null, 2)}
        </pre>
  </div>
</>
);
}