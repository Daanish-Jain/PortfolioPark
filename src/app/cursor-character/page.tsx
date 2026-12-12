import CursorCharacter from "@/components/CursorCharacter";

export default function CursorCharacterPage() {
  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-8 text-white font-sans">
      <div className="max-w-2xl text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Cursor-Following Character</h1>
        <p className="text-neutral-400 mb-6">
          Move your mouse around to see the character follow your cursor.
          This uses a pre-rendered frame sequence updated smoothly using requestAnimationFrame.
        </p>
      </div>

      {/* The component container */}
      <div className="w-full max-w-lg aspect-square bg-black rounded-xl overflow-hidden border border-neutral-800 shadow-2xl relative">
        <CursorCharacter
          trackingMode="window" // Follows cursor across the entire window
          smoothing={0.2}
          actionRadius={0.10}
          stateMap={{
            center: 0.07,
            right: 0.799,
            rightBottomRight: 0.824,
            bottomRight: 0.849,
            bottomBottomRight: 0.875,
            down: 0.90,
            bottomBottomLeft: 0.10,
            bottomLeft: 0.299,
            leftBottomLeft: 0.349,
            left: 0.399,
            leftTopLeft: 0.433,
            topLeft: 0.466,
            topTopLeft: 0.55,
            up: 0.633,
            topTopRight: 0.683,
            topRight: 0.732,
            rightTopRight: 0.766,
          }}
        />

        {/* Overlay instructions */}
        <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
          <span className="bg-black/50 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs text-white/80">
            Window Tracking Mode
          </span>
        </div>
      </div>
    </div>
  );
}
