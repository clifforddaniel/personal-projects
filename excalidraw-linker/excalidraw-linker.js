// === Timeout failsafe: prevents QuickAdd from hanging forever ===
const timeout = setTimeout(() => {
    new obsidian.Notice("⏰ Drawing script timeout — exiting.");
    throw new Error("Script timeout");
}, 10000); // 10 seconds

// === Main Drawing Macro ===
module.exports = async ({ app, quickAddApi, obsidian }) => {
    let cancelled = false;

    // ESC key listener for manual cancel
    const escListener = (e) => {
        if (e.key === "Escape") {
            cancelled = true;
            new obsidian.Notice("🛑 Drawing macro cancelled by ESC.");
            window.removeEventListener("keydown", escListener);
        }
    };
    window.addEventListener("keydown", escListener);

    try {
        // === Template Selection Prompt ===
        if (cancelled) return;
        const selectedTemplate = await quickAddApi.suggester(["Blank", "Grid"], ["Blank", "Grid"]);
        if (!selectedTemplate) {
            new obsidian.Notice("🛑 Cancelled before template selection.");
            return;
        }
        if (cancelled) return;

        // === Get currently active note ===
        const currentFile = app.workspace.getActiveFile();
        if (!currentFile) {
            new obsidian.Notice("⚠️ No active note open.");
            return;
        }

        // === Path and Naming Setup ===
        const currentFilePath = currentFile.path;
        const basePathParts = currentFilePath.split("/");
        const baseFileName = currentFile.basename;
        const baseFolder = basePathParts.slice(0, -1).join("/");
        const noteTitle = baseFileName;

        const drawingsBase = `Drawings/${baseFolder}`;
        const flatDrawingPath = `${drawingsBase}/${noteTitle}.excalidraw.md`;
        const drawingFolderPath = `${drawingsBase}/${noteTitle}`;

        // Create mirrored drawing folders if needed
        await ensureFolderExists(app, drawingsBase);
        if (cancelled) return;

        // === Determine whether to flatten or nest ===
        const drawingFiles = app.vault.getFiles().filter(f =>
            f.path.startsWith(drawingFolderPath) &&
            f.basename.startsWith("Drawing") &&
            f.extension === "md"
        );
        const existingFlatDrawing = app.vault.getAbstractFileByPath(flatDrawingPath);

        let targetPath;

        // If flat version exists and it's time for Drawing 2, convert structure
        if (existingFlatDrawing && drawingFiles.length === 0) {
            await ensureFolderExists(app, drawingFolderPath);
            const movedPath = `${drawingFolderPath}/Drawing 1.excalidraw.md`;
            await app.fileManager.renameFile(existingFlatDrawing, movedPath);
            targetPath = `${drawingFolderPath}/Drawing 2.excalidraw.md`;
        }
        // Add Drawing N inside the folder
        else if (drawingFiles.length > 0) {
            const numbers = drawingFiles.map(f => {
                const match = f.basename.match(/^Drawing (\d+)/);
                return match ? parseInt(match[1]) : 0;
            });
            const next = Math.max(...numbers, 1) + 1;
            targetPath = `${drawingFolderPath}/Drawing ${next}.excalidraw.md`;
        }
        // First ever drawing: flat
        else {
            targetPath = flatDrawingPath;
        }

        if (cancelled) return;

        // === Load template content ===
        const templatePathMap = {
            "Blank": "Templater/Excalidraw/Blank Drawing.excalidraw.md",
            "Grid": "Templater/Excalidraw/Grid Drawing.excalidraw.md"
        };
        const templatePath = templatePathMap[selectedTemplate];
        const templateFile = app.vault.getAbstractFileByPath(templatePath);

        if (!templateFile) {
            new obsidian.Notice(`❌ Template not found: ${templatePath}`);
            return;
        }

        // Add backlink to the source note at bottom of the canvas
        let content = await app.vault.read(templateFile);
        const backlink = `\n\n[[${currentFile.path}]]\n`;
        content += backlink;
        if (cancelled) return;

        // === Create the new drawing ===
        await app.vault.create(targetPath, content);

        // === Open the new drawing in a right-hand Excalidraw pane ===
        const newFile = app.vault.getAbstractFileByPath(targetPath);
        const rightLeaf = app.workspace.splitActiveLeaf("vertical");
        await rightLeaf.openFile(newFile);
        await rightLeaf.setViewState({
            type: "excalidraw",
            state: { file: newFile.path },
            active: true
        });

        // === Insert link into the original note ===
        await app.vault.append(currentFile, `\n![[${targetPath}]]\n`);
        new obsidian.Notice(`✅ Created and linked: ${targetPath}`);
    }

    // === Catch any errors safely ===
    catch (err) {
        new obsidian.Notice(`❌ Drawing macro error: ${err.message}`);
        console.error(err);
    }

    // === Cleanup: timeout + key listener ===
    finally {
        window.removeEventListener("keydown", escListener);
        clearTimeout(timeout);
    }
};

// === Utility: Recursively ensure a folder path exists ===
async function ensureFolderExists(app, path) {
    const parts = path.split("/");
    let current = "";
    for (const part of parts) {
        current = current ? `${current}/${part}` : part;
        const existing = app.vault.getAbstractFileByPath(current);
        if (!existing) {
            await app.vault.createFolder(current);
        }
    }
}
