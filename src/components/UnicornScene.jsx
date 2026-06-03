import UnicornScene from "unicornstudio-react";

export function UnicornSceneWrapper({
  projectId,
  width = "100%",
  height = "100%",
  className = "",
}) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <UnicornScene
        projectId={projectId}
        width={width}
        height={height}
        scale={1}
        dpi={1.5}
        sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.12/dist/unicornStudio.umd.js"
      />
    </div>
  );
}
