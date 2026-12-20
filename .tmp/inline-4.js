
      const frameWidth = 20;
      const rowHeight = 30;
      const SPINE_UNIT_CONFIGS = {
        swordsman: {
          label: "\u5251\u58eb",
          projectUrl: "/src/faxian/leg/swordsman/project.json",
          imageBaseUrl: "/src/faxian/leg/swordsman/",
          materialForegroundImageKeys: [],
          materialForegroundNormalizeOptions: {},
          enabled: true,
          featureGroups: ["swordsman"],
        },
        spearman: {
          label: "\u67aa\u5175",
          projectUrl: "/src/faxian/leg/spearman/project.json",
          imageBaseUrl: "/src/faxian/leg/spearman/",
          materialForegroundImageKeys: [],
          materialForegroundNormalizeOptions: {},
          enabled: true,
          featureGroups: ["swordsman"],
        },
        musketeer: {
          label: "\u706b\u67aa\u5175",
          projectUrl: "/src/faxian/leg/musketeer/project.json",
          imageBaseUrl: "/src/faxian/leg/musketeer/",
          materialForegroundImageKeys: [],
          materialForegroundNormalizeOptions: {},
          enabled: true,
          featureGroups: ["swordsman"],
        },
        cavalry: {
          label: "\u9a91\u5175",
          projectUrl: "/src/faxian/leg/cavalry/project.json",
          imageBaseUrl: "/src/faxian/leg/cavalry/",
          materialForegroundImageKeys: [],
          materialForegroundNormalizeOptions: {},
          enabled: true,
          featureGroups: ["swordsman"],
        },
        archer: {
          label: "\u5f13\u5175",
          projectUrl: "/src/faxian/leg/archer/project.json",
          imageBaseUrl: "/src/faxian/leg/archer/",
          materialForegroundImageKeys: ["newSword"],
          materialForegroundNormalizeOptions: {
            newSword: {
              removeDarkGuideLine: true,
            },
          },
          enabled: true,
          featureGroups: ["archer"],
        },
      };
      SPINE_UNIT_CONFIGS.swordsman.label = "\u5251\u58eb";
      SPINE_UNIT_CONFIGS.spearman.label = "\u67aa\u5175";
      SPINE_UNIT_CONFIGS.musketeer.label = "\u706b\u67aa\u5175";
      SPINE_UNIT_CONFIGS.cavalry.label = "\u9a91\u5175";
      SPINE_UNIT_CONFIGS.archer.label = "\u5f13\u5175";
      const state = {
        name: "\u9ed8\u8ba4",
        fps: 36,
        duration: 95,
        currentFrame: 0,
        currentUnitType: "swordsman",
        selectedNodeId: "root",
        selectedKey: null,
        selectedPieceNodeId: null,
        bindingBoneTool: null,
        pendingFreeBoneStart: null,
        pendingBoneParent: null,
        workspaceMode: "animation",
        editMode: "node",
        bindingDragMode: "node",
        renderMode: "texture",
        showSkeletonOverlay: false,
        showSpecialAnchorBones: false,
        keyframeSource: "previous",
        keyMoveMode: "single",
        keyframeClipboard: null,
        actions: [],
        selectedActionId: null,
        arrowVisibilityTracks: {},
        arrowParentTracks: {},
        slashFxVisibilityTracks: {},
        slashFxParentTracks: {},
        slashFxActionHiddenMap: {},
        motionTrackingSession: null,
        motionTrackingPreview: null,
        customImages: {},
        imageCleanup: {
          enabled: true,
          backgroundMode: "white",
          tolerance: 28,
          customColor: "#ffffff",
          edgeRepair: true,
          alphaShrink: true,
          supersample: true,
          curveRebuild: false,
        },
        stageView: {
          zoom: 1,
          x: 0,
          y: 0,
        },
        stagePointerWorld: null,
        playing: false,
        nodes: [
          {
            id: "root",
            name: "root",
            parentId: null,
            x: 420,
            y: 330,
            rotation: -90,
            length: 90,
            scaleX: 1,
            scaleY: 1,
            color: "#35b6b4",
            bindPose: { x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
          },
          {
            id: "torso",
            name: "torso",
            parentId: "root",
            x: 0,
            y: 0,
            rotation: 0,
            length: 110,
            scaleX: 1,
            scaleY: 1,
            color: "#e6a23c",
            bindPose: { x: 0, y: 0, rotation: 0, length: 110, scaleX: 1, scaleY: 1 },
          },
          {
            id: "arm",
            name: "arm",
            parentId: "torso",
            x: 0,
            y: 0,
            rotation: -45,
            length: 86,
            scaleX: 1,
            scaleY: 1,
            color: "#d96a7b",
            bindPose: { x: 0, y: 0, rotation: -45, length: 86, scaleX: 1, scaleY: 1 },
          },
        ],
        timelines: {
          root: [
            { frame: 0, x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
            { frame: 48, x: 420, y: 330, rotation: -104, length: 90, scaleX: 1, scaleY: 1 },
            { frame: 95, x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
          ],
          torso: [
            { frame: 0, x: 0, y: 0, rotation: 0, length: 110, scaleX: 1, scaleY: 1 },
            { frame: 32, x: 0, y: 0, rotation: -8, length: 110, scaleX: 1, scaleY: 1 },
            { frame: 64, x: 0, y: 0, rotation: 8, length: 110, scaleX: 1, scaleY: 1 },
            { frame: 95, x: 0, y: 0, rotation: 0, length: 110, scaleX: 1, scaleY: 1 },
          ],
          arm: [
            { frame: 0, x: 0, y: 0, rotation: -45, length: 86, scaleX: 1, scaleY: 1 },
            { frame: 24, x: 0, y: 0, rotation: -100, length: 86, scaleX: 1, scaleY: 1 },
            { frame: 48, x: 0, y: 0, rotation: 20, length: 86, scaleX: 1, scaleY: 1 },
            { frame: 72, x: 0, y: 0, rotation: -70, length: 86, scaleX: 1, scaleY: 1 },
            { frame: 95, x: 0, y: 0, rotation: -45, length: 86, scaleX: 1, scaleY: 1 },
          ],
        },
      };

      const runtimeCache = {
        pieceNodes: null,
        nodeById: null,
        arrowPieceByCarrierId: null,
        slashFxPieceByCarrierId: null,
        normalizedArrowVisibilityTracks: new WeakMap(),
        normalizedArrowParentTracks: new WeakMap(),
        normalizedSlashFxVisibilityTracks: new WeakMap(),
        normalizedSlashFxParentTracks: new WeakMap(),
      };

      function resetRuntimeCaches() {
        runtimeCache.pieceNodes = null;
        runtimeCache.nodeById = null;
        runtimeCache.arrowPieceByCarrierId = null;
        runtimeCache.slashFxPieceByCarrierId = null;
      }

      function cachedNodeById(nodeId) {
        if (!nodeId) return null;
        if (!runtimeCache.nodeById) {
          runtimeCache.nodeById = new Map(state.nodes.map((node) => [node.id, node]));
        }
        return runtimeCache.nodeById.get(nodeId) || null;
      }

      function cachedPieceNodes() {
        if (!runtimeCache.pieceNodes) {
          runtimeCache.pieceNodes = state.nodes.filter((node) => node.attachment);
        }
        return runtimeCache.pieceNodes;
      }

      function ensureRigPieceCaches() {
        if (runtimeCache.arrowPieceByCarrierId && runtimeCache.slashFxPieceByCarrierId) return;
        runtimeCache.arrowPieceByCarrierId = new Map();
        runtimeCache.slashFxPieceByCarrierId = new Map();
        cachedPieceNodes().forEach((piece) => {
          if (piece.role === "arrow-piece") {
            const carrier = arrowCarrierBoneForPiece(piece);
            if (carrier) runtimeCache.arrowPieceByCarrierId.set(carrier.id, piece);
          }
          if (piece.role === "slash-fx-piece") {
            const carrier = slashFxCarrierBoneForPiece(piece);
            if (carrier) runtimeCache.slashFxPieceByCarrierId.set(carrier.id, piece);
          }
        });
      }

      function cachedNormalizedTrack(track, duration, cache, normalizeFn) {
        if (!Array.isArray(track)) return [];
        const cached = cache.get(track);
        if (cached && cached.duration === duration) return cached.value;
        const value = normalizeFn(track, duration);
        cache.set(track, { duration, value });
        return value;
      }

      const el = {
        app: document.querySelector(".app"),
        stage: document.getElementById("stage"),
        unitTypeSelect: document.getElementById("unitTypeSelect"),
        actionList: document.getElementById("actionList"),
        actionNameInput: document.getElementById("actionNameInput"),
        newActionBtn: document.getElementById("newActionBtn"),
        saveActionBtn: document.getElementById("saveActionBtn"),
        applyIdleToActionBtn: document.getElementById("applyIdleToActionBtn"),
        deleteActionBtn: document.getElementById("deleteActionBtn"),
        nodeList: document.getElementById("nodeList"),
        pieceList: document.getElementById("pieceList"),
        addNodeBtn: document.getElementById("addNodeBtn"),
        addPieceBtn: document.getElementById("addPieceBtn"),
        deletePieceBtn: document.getElementById("deletePieceBtn"),
        deleteNodeBtn: document.getElementById("deleteNodeBtn"),
        keyframeBtn: document.getElementById("keyframeBtn"),
        keySourcePrevBtn: document.getElementById("keySourcePrevBtn"),
        keySourceNextBtn: document.getElementById("keySourceNextBtn"),
        keySourceStartBtn: document.getElementById("keySourceStartBtn"),
        arrowVisibilityRow: document.getElementById("arrowVisibilityRow"),
        arrowShowBtn: document.getElementById("arrowShowBtn"),
        arrowHideBtn: document.getElementById("arrowHideBtn"),
        arrowResetActionVisibilityBtn: document.getElementById("arrowResetActionVisibilityBtn"),
        arrowParentRow: document.getElementById("arrowParentRow"),
        arrowParentSelect: document.getElementById("arrowParentSelect"),
        arrowBindParentBtn: document.getElementById("arrowBindParentBtn"),
        arrowUnbindParentBtn: document.getElementById("arrowUnbindParentBtn"),
        slashFxVisibilityRow: document.getElementById("slashFxVisibilityRow"),
        slashFxShowBtn: document.getElementById("slashFxShowBtn"),
        slashFxHideBtn: document.getElementById("slashFxHideBtn"),
        slashFxResetActionVisibilityBtn: document.getElementById("slashFxResetActionVisibilityBtn"),
        slashFxActionVisibilityBtn: document.getElementById("slashFxActionVisibilityBtn"),
        slashFxParentRow: document.getElementById("slashFxParentRow"),
        slashFxParentSelect: document.getElementById("slashFxParentSelect"),
        slashFxBindParentBtn: document.getElementById("slashFxBindParentBtn"),
        slashFxUnbindParentBtn: document.getElementById("slashFxUnbindParentBtn"),
        deleteKeyBtn: document.getElementById("deleteKeyBtn"),
        deleteFrameKeysBtn: document.getElementById("deleteFrameKeysBtn"),
        copyKeyframeBtn: document.getElementById("copyKeyframeBtn"),
        pasteKeyframeBtn: document.getElementById("pasteKeyframeBtn"),
        keyMoveModeBtn: document.getElementById("keyMoveModeBtn"),
        snapAllBtn: document.getElementById("snapAllBtn"),
        playBtn: document.getElementById("playBtn"),
        prevFrameBtn: document.getElementById("prevFrameBtn"),
        nextFrameBtn: document.getElementById("nextFrameBtn"),
        frameInput: document.getElementById("frameInput"),
        fpsInput: document.getElementById("fpsInput"),
        durationInput: document.getElementById("durationInput"),
        timeStatus: document.getElementById("timeStatus"),
        stageWorldStatus: document.getElementById("stageWorldStatus"),
        tracks: document.getElementById("tracks"),
        tracksViewport: document.getElementById("tracksViewport"),
        trackLabels: document.getElementById("trackLabels"),
        nodeNameInput: document.getElementById("nodeNameInput"),
        parentSelect: document.getElementById("parentSelect"),
        independentBoneRow: document.getElementById("independentBoneRow"),
        independentBoneSelect: document.getElementById("independentBoneSelect"),
        xInput: document.getElementById("xInput"),
        yInput: document.getElementById("yInput"),
        rotationInput: document.getElementById("rotationInput"),
        lengthInput: document.getElementById("lengthInput"),
        scaleXInput: document.getElementById("scaleXInput"),
        scaleYInput: document.getElementById("scaleYInput"),
        colorInput: document.getElementById("colorInput"),
        attachmentImageSelect: document.getElementById("attachmentImageSelect"),
        attachmentVariantSelect: document.getElementById("attachmentVariantSelect"),
        attachmentLegAssetSelect: document.getElementById("attachmentLegAssetSelect"),
        attachmentVariantAddBtn: document.getElementById("attachmentVariantAddBtn"),
        attachmentVariantImportBtn: document.getElementById("attachmentVariantImportBtn"),
        attachmentVariantBrowseBtn: document.getElementById("attachmentVariantBrowseBtn"),
        attachmentVariantDefaultBtn: document.getElementById("attachmentVariantDefaultBtn"),
        attachmentVariantRemoveBtn: document.getElementById("attachmentVariantRemoveBtn"),
        attachmentImageKeySelect: document.getElementById("attachmentImageKeySelect"),
        attachmentImageKeySetBtn: document.getElementById("attachmentImageKeySetBtn"),
        attachmentImageKeyDeleteBtn: document.getElementById("attachmentImageKeyDeleteBtn"),
        attachmentOffsetXInput: document.getElementById("attachmentOffsetXInput"),
        attachmentOffsetYInput: document.getElementById("attachmentOffsetYInput"),
        attachmentWidthInput: document.getElementById("attachmentWidthInput"),
        attachmentLengthScaleInput: document.getElementById("attachmentLengthScaleInput"),
        attachmentRotationInput: document.getElementById("attachmentRotationInput"),
        attachmentAlphaInput: document.getElementById("attachmentAlphaInput"),
        attachmentLayerInput: document.getElementById("attachmentLayerInput"),
        layerUpBtn: document.getElementById("layerUpBtn"),
        layerDownBtn: document.getElementById("layerDownBtn"),
        attachmentAnchorXInput: document.getElementById("attachmentAnchorXInput"),
        attachmentSegmentsInput: document.getElementById("attachmentSegmentsInput"),
        attachmentReverseInput: document.getElementById("attachmentReverseInput"),
        attachmentScarfEnabledInput: document.getElementById("attachmentScarfEnabledInput"),
        attachmentScarfSplitInput: document.getElementById("attachmentScarfSplitInput"),
        attachmentScarfRootXInput: document.getElementById("attachmentScarfRootXInput"),
        attachmentScarfRootYInput: document.getElementById("attachmentScarfRootYInput"),
        attachmentScarfTipXInput: document.getElementById("attachmentScarfTipXInput"),
        attachmentScarfTipYInput: document.getElementById("attachmentScarfTipYInput"),
        attachmentScarfStiffnessInput: document.getElementById("attachmentScarfStiffnessInput"),
        attachmentScarfDampingInput: document.getElementById("attachmentScarfDampingInput"),
        attachmentScarfGravityInput: document.getElementById("attachmentScarfGravityInput"),
        attachmentScarfWaveInput: document.getElementById("attachmentScarfWaveInput"),
        attachmentHemEnabledInput: document.getElementById("attachmentHemEnabledInput"),
        attachmentHemXInput: document.getElementById("attachmentHemXInput"),
        attachmentHemYInput: document.getElementById("attachmentHemYInput"),
        attachmentHemLengthInput: document.getElementById("attachmentHemLengthInput"),
        attachmentHemAngleInput: document.getElementById("attachmentHemAngleInput"),
        bindingPanel: document.getElementById("bindingPanel"),
        bindingModeBtn: document.getElementById("bindingModeBtn"),
        weaponImageSelect: document.getElementById("weaponImageSelect"),
        addWeaponBoneBtn: document.getElementById("addWeaponBoneBtn"),
        addRootBoneBtn: document.getElementById("addRootBoneBtn"),
        applyWeaponImageBtn: document.getElementById("applyWeaponImageBtn"),
        createBowRigBtn: document.getElementById("createBowRigBtn"),
        createArrowRigBtn: document.getElementById("createArrowRigBtn"),
        createSlashFxRigBtn: document.getElementById("createSlashFxRigBtn"),
        attachmentVariantFileInput: document.getElementById("attachmentVariantFileInput"),
        addBoneFromNodeBtn: document.getElementById("addBoneFromNodeBtn"),
        addFreeBoneBtn: document.getElementById("addFreeBoneBtn"),
        captureBindPoseBtn: document.getElementById("captureBindPoseBtn"),
        resetToBindPoseBtn: document.getElementById("resetToBindPoseBtn"),
        autoBindUnboundBonesBtn: document.getElementById("autoBindUnboundBonesBtn"),
        pieceParentSelect: document.getElementById("pieceParentSelect"),
        pieceBoneSelect: document.getElementById("pieceBoneSelect"),
        togglePieceBoneBindingBtn: document.getElementById("togglePieceBoneBindingBtn"),
        pieceXInput: document.getElementById("pieceXInput"),
        pieceYInput: document.getElementById("pieceYInput"),
        pieceScaleInput: document.getElementById("pieceScaleInput"),
        pieceRotationInput: document.getElementById("pieceRotationInput"),
        cleanSelectedPieceImageBtn: document.getElementById("cleanSelectedPieceImageBtn"),
        jsonPreview: document.getElementById("jsonPreview"),
        copyJsonBtn: document.getElementById("copyJsonBtn"),
        applyJsonBtn: document.getElementById("applyJsonBtn"),
        saveJsonFileBtn: document.getElementById("saveJsonFileBtn"),
        exportBtn: document.getElementById("exportBtn"),
        importBtn: document.getElementById("importBtn"),
        fileInput: document.getElementById("fileInput"),
        sampleBtn: document.getElementById("sampleBtn"),
        walkSampleBtn: document.getElementById("walkSampleBtn"),
        slashSampleBtn: document.getElementById("slashSampleBtn"),
        newVersionSampleBtn: document.getElementById("newVersionSampleBtn"),
        replaceMaterialBtn: document.getElementById("replaceMaterialBtn"),
        materialInput: document.getElementById("materialInput"),
        imageCleanupEnabledInput: document.getElementById("imageCleanupEnabledInput"),
        imageCleanupBackgroundModeSelect: document.getElementById("imageCleanupBackgroundModeSelect"),
        imageCleanupToleranceInput: document.getElementById("imageCleanupToleranceInput"),
        imageCleanupCustomColorInput: document.getElementById("imageCleanupCustomColorInput"),
        imageCleanupEdgeRepairInput: document.getElementById("imageCleanupEdgeRepairInput"),
        imageCleanupShrinkInput: document.getElementById("imageCleanupShrinkInput"),
        imageCleanupSupersampleInput: document.getElementById("imageCleanupSupersampleInput"),
        imageCleanupCurveInput: document.getElementById("imageCleanupCurveInput"),
        idleAnimationBtn: document.getElementById("idleAnimationBtn"),
        threeQuarterSampleBtn: document.getElementById("threeQuarterSampleBtn"),
        swordsmanFeatureGroup: document.getElementById("swordsmanFeatureGroup"),
        archerFeatureGroup: document.getElementById("archerFeatureGroup"),
        viewToggleBtn: document.getElementById("viewToggleBtn"),
        skeletonOverlayBtn: document.getElementById("skeletonOverlayBtn"),
        specialAnchorToggleBtn: document.getElementById("specialAnchorToggleBtn"),
        newProjectBtn: document.getElementById("newProjectBtn"),
        nodeModeBtn: document.getElementById("nodeModeBtn"),
        boneModeBtn: document.getElementById("boneModeBtn"),
        stretchModeBtn: document.getElementById("stretchModeBtn"),
        bindingNodeModeBtn: document.getElementById("bindingNodeModeBtn"),
        bindingPieceModeBtn: document.getElementById("bindingPieceModeBtn"),
        bindingBoneModeBtn: document.getElementById("bindingBoneModeBtn"),
        bindingStretchModeBtn: document.getElementById("bindingStretchModeBtn"),
        toast: document.getElementById("toast"),
        motionTrackingInput: document.getElementById("motionTrackingInput"),
        motionTrackingStart: document.getElementById("motionTrackingStart"),
        motionTrackingScale: document.getElementById("motionTrackingScale"),
        motionTrackingOffsetX: document.getElementById("motionTrackingOffsetX"),
        motionTrackingOffsetY: document.getElementById("motionTrackingOffsetY"),
        motionTrackingStartBtn: document.getElementById("motionTrackingStartBtn"),
        motionTrackingPrevBtn: document.getElementById("motionTrackingPrevBtn"),
        motionTrackingNextBtn: document.getElementById("motionTrackingNextBtn"),
        motionTrackingAllowErrors: document.getElementById("motionTrackingAllowErrors"),
        motionTrackingPreview: document.getElementById("motionTrackingPreview"),
        motionTrackingStatus: document.getElementById("motionTrackingStatus"),
        motionTrackingConfirm: document.getElementById("motionTrackingConfirm"),
        motionTrackingCancel: document.getElementById("motionTrackingCancel"),
      };

      let motionTrackerApi = null;
      let motionSolverApi = null;
      let motionSessionApi = null;

      function motionStatus(message, kind = "") {
        if (!el.motionTrackingStatus) return;
        el.motionTrackingStatus.textContent = message;
        el.motionTrackingStatus.className = `motion-track-status ${kind}`;
      }

      function motionBoneNodes() {
        return state.nodes.filter((node) => !node.attachment && node.id !== "root");
      }

      async function readMotionImage(file) {
        const url = URL.createObjectURL(file);
        const bitmap = await createImageBitmap(file);
        return { name: file.name, url, bitmap, width: bitmap.width, height: bitmap.height };
      }

      function motionImagePixels(bitmap) {
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(bitmap, 0, 0);
        return context.getImageData(0, 0, bitmap.width, bitmap.height);
      }

      function motionImageToWorld(point) {
        const scale = Number(el.motionTrackingScale.value) || 1;
        return {
          x: point.x * scale + (Number(el.motionTrackingOffsetX.value) || 0),
          y: point.y * scale + (Number(el.motionTrackingOffsetY.value) || 0),
        };
      }

      function motionWorldToImage(point) {
        const scale = Number(el.motionTrackingScale.value) || 1;
        return {
          x: (point.x - (Number(el.motionTrackingOffsetX.value) || 0)) / scale,
          y: (point.y - (Number(el.motionTrackingOffsetY.value) || 0)) / scale,
        };
      }

      function motionMapFirstFrame(candidates, bones) {
        const remaining = candidates.map((candidate, index) => ({ ...candidate, index }));
        const points = {};
        for (const bone of bones) {
          const pose = worldPose(bone, state.currentFrame);
          const expected = motionWorldToImage({ x: pose.worldX, y: pose.worldY });
          let bestIndex = -1;
          let bestDistance = Infinity;
          remaining.forEach((candidate, index) => {
            const distance = Math.hypot(candidate.x - expected.x, candidate.y - expected.y);
            if (distance < bestDistance) {
              bestDistance = distance;
              bestIndex = index;
            }
          });
          if (bestIndex >= 0) {
            const [candidate] = remaining.splice(bestIndex, 1);
            points[bone.id] = { ...candidate, id: bone.id };
          }
        }
        return points;
      }

      async function runMotionTracking() {
        if (!motionTrackerApi || !motionSolverApi || !motionSessionApi) {
          motionStatus("跟踪模块仍在加载，请稍后再试", "error");
          return;
        }
        const files = [...(el.motionTrackingInput.files || [])];
        if (!files.length) {
          motionStatus("请先选择图片组", "error");
          return;
        }
        const images = await Promise.all(files.map(readMotionImage));
        const startFrame = Math.max(0, (Number(el.motionTrackingStart.value) || state.currentFrame + 1) - 1);
        const session = motionSessionApi.createTrackingSession({
          startFrame,
          fps: state.fps,
          duration: state.duration,
          images,
        });
        const bones = motionBoneNodes();
        if (!bones.length) {
          motionStatus("当前项目没有可跟踪骨骼", "error");
          return;
        }
        const referencePoseMap = Object.fromEntries(bones.map((bone) => [bone.id, getLocalPose(bone, startFrame)]));
        let previous = null;
        let firstPoints = null;
        for (let index = 0; index < session.frames.length; index += 1) {
          const item = session.frames[index];
          const imageData = motionImagePixels(item.image.bitmap);
          const detected = motionTrackerApi.detectGreenMarkers(imageData.data, imageData.width, imageData.height);
          let tracked;
          if (!previous) {
            firstPoints = motionMapFirstFrame(detected.candidates, bones);
            tracked = { points: firstPoints, statusByPoint: Object.fromEntries(Object.keys(firstPoints).map((id) => [id, "tracked"])), missingCounts: {} };
          } else {
            tracked = motionTrackerApi.trackFrame(previous, detected.candidates, { maxDistance: 55, maxMissingFrames: 1 });
          }
          const worldTargets = Object.fromEntries(Object.entries(tracked.points).map(([id, point]) => [id, motionImageToWorld(point)]));
          const solved = motionSolverApi.solveSkeleton(bones, worldTargets, referencePoseMap, { maxRootJump: 500 });
          const errors = Object.entries(solved.diagnostics).filter(([, diagnostic]) => diagnostic.status !== "tracked").map(([nodeId, diagnostic]) => ({ nodeId, status: diagnostic.status }));
          const nodePoses = Object.fromEntries(Object.entries(solved.poses).map(([nodeId, pose]) => [nodeId, { ...pose, frame: item.frame }]));
          const missingPoints = Object.fromEntries(errors.map(({ nodeId }) => {
            const pose = worldPose(bones.find((bone) => bone.id === nodeId), item.frame);
            return [nodeId, motionWorldToImage({ x: pose.worldX, y: pose.worldY })];
          }));
          const result = { imageIndex: item.imageIndex, nodePoses, points: tracked.points, missingPoints, errors, status: errors.length ? "partial" : "ready" };
          state.motionTrackingSession = motionSessionApi.addFrameResult(session, result);
          previous = tracked;
          motionStatus(`已处理 ${index + 1}/${session.frames.length} 张图片${errors.length ? `，异常 ${errors.length} 个` : ""}`, errors.length ? "error" : "ok");
        }
        state.motionTrackingPreview = { index: 0 };
        el.motionTrackingConfirm.disabled = false;
        el.motionTrackingCancel.disabled = false;
        showMotionTrackingFrame(0);
      }

      function showMotionTrackingFrame(index) {
        const session = state.motionTrackingSession;
        if (!session?.frames?.length) return;
        const max = session.frames.length - 1;
        const nextIndex = Math.max(0, Math.min(max, Number(index) || 0));
        state.motionTrackingPreview = { index: nextIndex };
        const item = session.frames[nextIndex];
        const result = session.results?.find((entry) => entry.imageIndex === item.imageIndex);
        if (item?.image?.bitmap) {
          const canvas = el.motionTrackingPreview;
          canvas.width = item.image.width;
          canvas.height = item.image.height;
          canvas.hidden = false;
          const context = canvas.getContext("2d");
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(item.image.bitmap, 0, 0);
          const errorIds = new Set((result?.errors || []).map((error) => error.nodeId));
          Object.entries(result?.points || {}).forEach(([nodeId, point]) => {
            context.beginPath();
            context.arc(point.x, point.y, Math.max(5, point.radius || 6), 0, Math.PI * 2);
            context.lineWidth = 3;
            context.strokeStyle = errorIds.has(nodeId) ? "#ef5350" : "#64d98a";
            context.stroke();
            context.fillStyle = errorIds.has(nodeId) ? "#ef5350" : "#64d98a";
            context.font = "12px sans-serif";
            context.fillText(nodeId, point.x + 8, point.y - 8);
          });
          Object.entries(result?.missingPoints || {}).forEach(([nodeId, point]) => {
            context.beginPath();
            context.arc(point.x, point.y, 8, 0, Math.PI * 2);
            context.lineWidth = 4;
            context.strokeStyle = "#ef5350";
            context.stroke();
            context.fillStyle = "#ef5350";
            context.font = "12px sans-serif";
            context.fillText(`${nodeId} 未跟踪`, point.x + 10, point.y + 4);
          });
        }
        const errors = result?.errors?.length || 0;
        motionStatus(`第 ${nextIndex + 1}/${session.frames.length} 张，写入帧 ${item.frame + 1}${errors ? `，红色异常 ${errors} 个` : ""}`, errors ? "error" : "ok");
        state.currentFrame = item.frame;
        renderAll();
      }

      function confirmMotionTracking() {
        const session = state.motionTrackingSession;
        const action = selectedAction();
        if (!session || !action) return motionStatus("没有可写入的临时结果或当前动作", "error");
        try {
          const patch = motionSessionApi.buildTimelinePatch(session, projectData(), action.id, { allowErrors: el.motionTrackingAllowErrors.checked });
          state.timelines = patch.topLevelTimelines;
          action.timelines = patch.actionTimelines;
          renderAll();
          motionStatus(`已写入 ${session.results.length} 张图片的关键帧`, "ok");
          el.motionTrackingConfirm.disabled = true;
        } catch (error) {
          motionStatus(error.message, "error");
        }
      }

      function cancelMotionTracking() {
        state.motionTrackingSession = null;
        state.motionTrackingPreview = null;
        el.motionTrackingPreview.hidden = true;
        el.motionTrackingConfirm.disabled = true;
        el.motionTrackingCancel.disabled = true;
        motionStatus("已取消临时结果");
      }

      async function initMotionTracking() {
        [motionTrackerApi, motionSolverApi, motionSessionApi] = await Promise.all([
          import("./spine-motion-tracker.js"),
          import("./spine-motion-solver.js"),
          import("./spine-motion-session.js"),
        ]);
        el.motionTrackingStart.value = Math.round(state.currentFrame) + 1;
        el.motionTrackingInput.addEventListener("change", () => motionStatus(`已选择 ${el.motionTrackingInput.files.length} 张图片`));
        el.motionTrackingStartBtn.addEventListener("click", () => runMotionTracking().catch((error) => motionStatus(`跟踪失败：${error.message}`, "error")));
        el.motionTrackingPrevBtn.addEventListener("click", () => showMotionTrackingFrame((state.motionTrackingPreview?.index || 0) - 1));
        el.motionTrackingNextBtn.addEventListener("click", () => showMotionTrackingFrame((state.motionTrackingPreview?.index || 0) + 1));
        el.motionTrackingConfirm.addEventListener("click", confirmMotionTracking);
        el.motionTrackingCancel.addEventListener("click", cancelMotionTracking);
      }

      const ctx = el.stage.getContext("2d");
      let drag = null;
      let rafId = 0;
      let lastTime = 0;
      let drawAlphaMultiplier = 1;
      let ignorePoseOverrides = false;
      let actionAutosavePaused = false;
      const imageVisibleBoundsCache = new WeakMap();
      const poseOverrides = new Map();
      const dynamicScarves = new Map();
      const warriorImages = loadWarriorImages();
      const customImagePrefix = "custom:";
      const spearmanFistCustomImageId = `${customImagePrefix}spearman-fist-image`;
      const spearmanFistBoneRole = "spearman-fist-bone";
      const spearmanFistPieceRole = "spearman-fist-piece";
      const legAssetPrefix = "leg:";
      const rootLegAssetBasePath = "/src/faxian/leg/";
      window.addEventListener("spine-leg-asset-options-ready", () => {
        if (typeof renderAll === "function") renderAll();
      });
      const materialReferencePath = `${rootLegAssetBasePath}%E7%B4%A0%E6%9D%90.png`;
      const baseMaterialReplacementSpecs = [
        { id: "head", imageKey: "newHead", targetWidth: 283, targetHeight: 265 },
        { id: "torso", imageKey: "newTorso", targetWidth: 345, targetHeight: 609 },
        { id: "rightArm", imageKey: "newRightArm", targetWidth: 217, targetHeight: 488 },
        { id: "leftArm", imageKey: "newLeftArm", targetWidth: 214, targetHeight: 506 },
        { id: "rightLeg", imageKey: "newRightLeg", targetWidth: 236, targetHeight: 511 },
        { id: "leftLeg", imageKey: "newLeftLeg", targetWidth: 243, targetHeight: 468 },
        { id: "sword", imageKey: "newSword", targetWidth: 104, targetHeight: 637 },
      ];
      const materialReplacementOptions = {
        backgroundTolerance: 45,
        minPixels: 1000,
        padding: 2,
      };

      function renderImageCleanupControls() {
        const enabled = el.imageCleanupEnabledInput?.checked !== false;
        const customMode = (el.imageCleanupBackgroundModeSelect?.value || "white") === "custom";
        [
          el.imageCleanupBackgroundModeSelect,
          el.imageCleanupToleranceInput,
          el.imageCleanupEdgeRepairInput,
          el.imageCleanupShrinkInput,
          el.imageCleanupSupersampleInput,
          el.imageCleanupCurveInput,
        ].forEach((input) => {
          if (input) input.disabled = !enabled;
        });
        if (el.imageCleanupCustomColorInput) {
          el.imageCleanupCustomColorInput.disabled = !enabled || !customMode;
        }
      }

      function syncImageCleanupStateFromInputs() {
        state.imageCleanup = normalizedImageCleanupOptions({
          enabled: el.imageCleanupEnabledInput?.checked !== false,
          backgroundMode: el.imageCleanupBackgroundModeSelect?.value || "white",
          tolerance: Number(el.imageCleanupToleranceInput?.value),
          customColor: el.imageCleanupCustomColorInput?.value || "#ffffff",
          edgeRepair: el.imageCleanupEdgeRepairInput?.checked !== false,
          alphaShrink: el.imageCleanupShrinkInput?.checked !== false,
          supersample: el.imageCleanupSupersampleInput?.checked !== false,
          curveRebuild: el.imageCleanupCurveInput?.checked === true,
        });
        renderImageCleanupControls();
      }

      function isSpearmanStyleUnit(unitType = state.currentUnitType) {
        return ["spearman", "musketeer"].includes(unitType);
      }

      function materialReplacementSpecsForUnit(unitType = state.currentUnitType) {
        const specs = baseMaterialReplacementSpecs.map((spec) => ({ ...spec }));
        if (isSpearmanStyleUnit(unitType)) {
          return specs.map((spec) =>
            spec.id === "sword"
              ? {
                  ...spec,
                  preserveComponentBounds: true,
                  preserveExtractedSize: true,
                }
              : spec,
          );
        }
        return specs;
      }

      function loadWarriorImages() {
        const sources = spineUnitImageSources();
        return Object.fromEntries(
          Object.entries(sources).map(([id, src]) => {
            const image = new Image();
            image.onload = drawStage;
            image.src = src;
            return [id, image];
          }),
        );
      }

      function spineUnitImageBasePath(unitType = state.currentUnitType) {
        const config = getSpineUnitConfig(unitType);
        const runtimeAssetUnitType = config.runtimeAssetUnitType;
        const runtimeConfig = runtimeAssetUnitType ? getSpineUnitConfig(runtimeAssetUnitType) : null;
        return runtimeConfig?.imageBaseUrl || config.imageBaseUrl || rootLegAssetBasePath;
      }

      function spineUnitRuntimeProjectUrl(unitType = state.currentUnitType) {
        const config = getSpineUnitConfig(unitType);
        return config.runtimeProjectUrl || config.projectUrl;
      }

      function spineUnitImageSources(unitType = state.currentUnitType) {
        const basePath = spineUnitImageBasePath(unitType);
        return {
          arm: "/ui/spine/warrior/arm_right.png",
          body: "/ui/spine/warrior/body.png",
          head: "/ui/spine/warrior/head.png",
          leg: "/ui/spine/warrior/leg.png",
          newHead: `${basePath}head.png`,
          newTorso: `${basePath}torso.png`,
          newLeftArm: `${basePath}leftarm.png`,
          newRightArm: `${basePath}rightarm.png`,
          newLeftLeg: `${basePath}leftleg.png`,
          newRightLeg: `${basePath}rightleg%20(1).png`,
          newSword: `${basePath}sword.png`,
        };
      }

      function setWarriorImageSource(id, src) {
        const image = warriorImages[id] || new Image();
        image.onload = drawStage;
        imageVisibleBoundsCache.delete(image);
        image.src = src;
        warriorImages[id] = image;
        return image;
      }

      async function refreshCurrentUnitAssetImages(unitType = state.currentUnitType) {
        const config = getSpineUnitConfig(unitType);
        const sources = spineUnitImageSources(unitType);
        const images = {};
        await Promise.all(
          Object.entries(sources).map(
            ([key, src]) =>
              new Promise((resolve) => {
                const image = new Image();
                image.onload = () => resolve();
                image.onerror = () => resolve();
                image.src = src;
                images[key] = image;
              }),
          ),
        );
        const materialKeys = config.materialForegroundImageKeys || [];
        await Promise.all(
          materialKeys.map(async (key) => {
            const image = images[key];
            if (!image?.complete) return;
            try {
              images[key] = await normalizeForegroundImage(image, config.materialForegroundNormalizeOptions?.[key] || {});
            } catch (error) {
              console.warn("Failed to normalize material foreground image for editor", key, error);
            }
          }),
        );
        Object.entries(images).forEach(([id, image]) => {
          warriorImages[id] = image;
          image.onload = drawStage;
        });
        Object.keys(warriorImages)
          .filter((id) => id.startsWith(legAssetPrefix))
          .forEach((id) => {
            setWarriorImageSource(id, legAssetUrl(id.slice(legAssetPrefix.length), unitType));
          });
      }

      function loadImage(src) {
        return new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve(image);
          image.onerror = () => reject(new Error(`Cannot load ${src}`));
          image.src = src;
        });
      }

      function loadFileImage(file) {
        return new Promise((resolve, reject) => {
          const url = URL.createObjectURL(file);
          const image = new Image();
          image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
          };
          image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error(`Cannot load ${file.name}`));
          };
          image.src = url;
        });
      }

      function imageToImageData(image) {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth || image.width;
        canvas.height = image.naturalHeight || image.height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, canvas.width, canvas.height);
      }

      // Cache per loaded image; every grid is still expressed in the original image coordinates.
      function imageMeshBounds(image) {
        const width = image.width || image.naturalWidth || 1;
        const height = image.height || image.naturalHeight || 1;
        const fallback = { left: 0, top: 0, right: width, bottom: height };
        if (image.complete === false || !(image.naturalWidth || image.width) || !(image.naturalHeight || image.height)) return fallback;
        const key = image.currentSrc || image.src || "";
        const previous = imageVisibleBoundsCache.get(image);
        if (previous && previous.key === key && previous.width === width && previous.height === height) return previous.bounds;
        let bounds = fallback;
        let rowBounds = null;
        try {
          const pixels = imageToImageData(image);
          let left = pixels.width, top = pixels.height, right = -1, bottom = -1;
          rowBounds = Array.from({ length: pixels.height }, () => ({ left: pixels.width, right: -1 }));
          for (let y = 0; y < pixels.height; y += 1) {
            for (let x = 0; x < pixels.width; x += 1) {
              if (pixels.data[(y * pixels.width + x) * 4 + 3] === 0) continue;
              left = Math.min(left, x); top = Math.min(top, y);
              right = Math.max(right, x + 1); bottom = Math.max(bottom, y + 1);
              rowBounds[y].left = Math.min(rowBounds[y].left, x);
              rowBounds[y].right = Math.max(rowBounds[y].right, x + 1);
            }
          }
          if (right > left && bottom > top) {
            bounds = { left: left * width / pixels.width, top: top * height / pixels.height, right: right * width / pixels.width, bottom: bottom * height / pixels.height };
          }
        } catch (error) {
          // Cross-origin or unreadable images retain the old full-image mesh.
        }
        imageVisibleBoundsCache.set(image, { key, width, height, bounds, rowBounds });
        return bounds;
      }

      function imageMeshRowBounds(image, bounds, rows) {
        if (!bounds || rows < 1) return [];
        const cached = imageVisibleBoundsCache.get(image);
        const spans = cached?.rowBounds;
        if (!spans) {
          return Array.from({ length: rows + 1 }, (_, row) => ({
            y: bounds.top + ((bounds.bottom - bounds.top) * row) / rows,
            left: bounds.left,
            right: bounds.right,
          }));
        }
        const visibleRows = [];
        for (let y = 0; y < spans.length; y += 1) {
          if (spans[y].right > spans[y].left) visibleRows.push(y);
        }
        if (!visibleRows.length) return [];
        return Array.from({ length: rows + 1 }, (_, row) => {
          const targetY = bounds.top + ((bounds.bottom - bounds.top) * row) / rows;
          let nearest = visibleRows[0];
          for (const y of visibleRows) {
            if (Math.abs(y - targetY) < Math.abs(nearest - targetY)) nearest = y;
          }
          return {
            y: row === rows ? bounds.bottom : row === 0 ? bounds.top : targetY,
            left: spans[nearest].left * image.width / spans.length,
            right: spans[nearest].right * image.width / spans.length,
          };
        });
      }

      function imageDataToImage(imageData) {
        const canvas = document.createElement("canvas");
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        canvas.getContext("2d").putImageData(imageData, 0, 0);
        return loadImage(canvas.toDataURL("image/png"));
      }

      function imageDataToDataUrl(imageData) {
        const canvas = document.createElement("canvas");
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        canvas.getContext("2d").putImageData(imageData, 0, 0);
        return canvas.toDataURL("image/png");
      }

      function cloneImageData(imageData) {
        return new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height);
      }

      function hexToRgbColor(hex) {
        const normalized = String(hex || "").trim().replace(/^#/, "");
        if (!/^[0-9a-f]{6}$/i.test(normalized)) return null;
        return [
          parseInt(normalized.slice(0, 2), 16),
          parseInt(normalized.slice(2, 4), 16),
          parseInt(normalized.slice(4, 6), 16),
        ];
      }

      function resolveImageCleanupBackgroundColor(options = state.imageCleanup) {
        const mode = String(options?.backgroundMode || "white");
        if (mode === "magenta") return [128, 0, 128];
        if (mode === "custom") return hexToRgbColor(options?.customColor) || [255, 255, 255];
        return [255, 255, 255];
      }

      function normalizedImageCleanupOptions(overrides = {}) {
        const source = {
          ...(state.imageCleanup || {}),
          ...(overrides || {}),
        };
        return {
          enabled: source.enabled !== false,
          backgroundMode: ["white", "magenta", "custom"].includes(source.backgroundMode)
            ? source.backgroundMode
            : "white",
          tolerance: Math.max(0, Math.min(255, Math.round(Number(source.tolerance) || 0))),
          customColor: /^#[0-9a-f]{6}$/i.test(String(source.customColor || ""))
            ? String(source.customColor)
            : "#ffffff",
          edgeRepair: source.edgeRepair !== false,
          alphaShrink: source.alphaShrink !== false,
          supersample: source.supersample !== false,
          curveRebuild: source.curveRebuild === true,
        };
      }

      function normalizeImageCleanupMetadata(cleanup = null) {
        if (!cleanup || typeof cleanup !== "object") return undefined;
        const sourceImageKey = String(cleanup.sourceImageKey || cleanup.sourceImage || "").trim();
        const sourceSrc = String(cleanup.sourceSrc || cleanup.sourceImageSrc || "").trim();
        return {
          sourceImageKey,
          sourceSrc,
          options: normalizedImageCleanupOptions(cleanup.options || cleanup),
        };
      }

      function colorDistanceToBackground(r, g, b, backgroundColor) {
        const dr = r - backgroundColor[0];
        const dg = g - backgroundColor[1];
        const db = b - backgroundColor[2];
        return Math.sqrt(dr * dr + dg * dg + db * db);
      }

      function backgroundMatchesCleanupColor(r, g, b, backgroundColor, tolerance, mode = "custom") {
        if (mode === "white") {
          const threshold = 255 - tolerance;
          return r >= threshold && g >= threshold && b >= threshold;
        }
        return (
          Math.abs(r - backgroundColor[0]) <= tolerance &&
          Math.abs(g - backgroundColor[1]) <= tolerance &&
          Math.abs(b - backgroundColor[2]) <= tolerance
        );
      }

      function fourNeighborIndices(index, width, height) {
        const neighbors = [];
        const x = index % width;
        const y = Math.floor(index / width);
        if (x > 0) neighbors.push(index - 1);
        if (x < width - 1) neighbors.push(index + 1);
        if (y > 0) neighbors.push(index - width);
        if (y < height - 1) neighbors.push(index + width);
        return neighbors;
      }

      function clearImageDataPixel(imageData, index) {
        const offset = index * 4;
        imageData.data[offset] = 0;
        imageData.data[offset + 1] = 0;
        imageData.data[offset + 2] = 0;
        imageData.data[offset + 3] = 0;
      }

      function floodRemoveCornerConnectedBackground(sourceImageData, options = {}) {
        const imageData = cloneImageData(sourceImageData);
        const { width, height, data } = imageData;
        const count = width * height;
        const config = normalizedImageCleanupOptions(options);
        const backgroundColor = resolveImageCleanupBackgroundColor(config);
        const visited = new Uint8Array(count);
        const queue = [];
        let cursor = 0;

        function matches(index) {
          const offset = index * 4;
          const alpha = data[offset + 3];
          if (alpha < 8) return true;
          return backgroundMatchesCleanupColor(
            data[offset],
            data[offset + 1],
            data[offset + 2],
            backgroundColor,
            config.tolerance,
            config.backgroundMode,
          );
        }

        function push(index) {
          if (visited[index] || !matches(index)) return;
          visited[index] = 1;
          queue.push(index);
        }

        push(0);
        push(width - 1);
        push((height - 1) * width);
        push(height * width - 1);

        while (cursor < queue.length) {
          const index = queue[cursor++];
          clearImageDataPixel(imageData, index);
          fourNeighborIndices(index, width, height).forEach(push);
        }
        return imageData;
      }

      function detectOpaqueComponentsFromImageData(imageData, minPixels = 1, alphaThreshold = 16) {
        const { width, height } = imageData;
        const mask = createOpaqueMask(imageData, alphaThreshold);
        const seen = new Uint8Array(mask.length);
        const components = [];
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index] || seen[index]) continue;
          const pixels = [index];
          seen[index] = 1;
          let minX = width;
          let minY = height;
          let maxX = 0;
          let maxY = 0;
          for (let cursor = 0; cursor < pixels.length; cursor += 1) {
            const current = pixels[cursor];
            const x = current % width;
            const y = Math.floor(current / width);
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
            fourNeighborIndices(current, width, height).forEach((neighbor) => {
              if (!mask[neighbor] || seen[neighbor]) return;
              seen[neighbor] = 1;
              pixels.push(neighbor);
            });
          }
          if (pixels.length < minPixels) continue;
          components.push({
            pixels,
            minX,
            minY,
            maxX,
            maxY,
            width: maxX - minX + 1,
            height: maxY - minY + 1,
            count: pixels.length,
          });
        }
        return components;
      }

      function averageOpaqueRgbFromImageData(imageData) {
        let r = 0;
        let g = 0;
        let b = 0;
        let weight = 0;
        for (let index = 0; index < imageData.width * imageData.height; index += 1) {
          const alpha = imageData.data[index * 4 + 3];
          if (alpha < 16) continue;
          const a = alpha / 255;
          r += imageData.data[index * 4] * a;
          g += imageData.data[index * 4 + 1] * a;
          b += imageData.data[index * 4 + 2] * a;
          weight += a;
        }
        if (weight <= 0) return [216, 208, 191];
        return [
          Math.max(0, Math.min(255, Math.round(r / weight))),
          Math.max(0, Math.min(255, Math.round(g / weight))),
          Math.max(0, Math.min(255, Math.round(b / weight))),
        ];
      }

      function averageOpaqueColorFromImageData(imageData) {
        const [r, g, b] = averageOpaqueRgbFromImageData(imageData);
        const toHex = (value) => value.toString(16).padStart(2, "0");
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      }

      function countTransparentNeighbors(mask, index, width, height) {
        return fourNeighborIndices(index, width, height).reduce((count, neighbor) => count + (mask[neighbor] ? 0 : 1), 0);
      }

      function sampleNearestCleanOpaqueColor(
        imageData,
        mask,
        x,
        y,
        backgroundColor,
        tolerance,
        mode = "custom",
        maxRadius = 8,
      ) {
        const { width, height, data } = imageData;
        for (let radius = 1; radius <= maxRadius; radius += 1) {
          let r = 0;
          let g = 0;
          let b = 0;
          let weight = 0;
          const minY = Math.max(0, y - radius);
          const maxY = Math.min(height - 1, y + radius);
          const minX = Math.max(0, x - radius);
          const maxX = Math.min(width - 1, x + radius);
          for (let py = minY; py <= maxY; py += 1) {
            for (let px = minX; px <= maxX; px += 1) {
              if (Math.abs(px - x) !== radius && Math.abs(py - y) !== radius) continue;
              const index = py * width + px;
              if (!mask[index]) continue;
              if (countTransparentNeighbors(mask, index, width, height) > 1) continue;
              const offset = index * 4;
              const alpha = data[offset + 3];
              if (alpha < 48) continue;
              const cr = data[offset];
              const cg = data[offset + 1];
              const cb = data[offset + 2];
              if (backgroundMatchesCleanupColor(cr, cg, cb, backgroundColor, tolerance, mode)) continue;
              const currentWeight = (alpha / 255) / (1 + Math.hypot(px - x, py - y));
              r += cr * currentWeight;
              g += cg * currentWeight;
              b += cb * currentWeight;
              weight += currentWeight;
            }
          }
          if (weight > 0) {
            return [
              Math.max(0, Math.min(255, Math.round(r / weight))),
              Math.max(0, Math.min(255, Math.round(g / weight))),
              Math.max(0, Math.min(255, Math.round(b / weight))),
            ];
          }
        }
        return null;
      }

      function pushColorAwayFromBackground(color, backgroundColor, fallbackColor) {
        return [0, 1, 2].map((channel) => {
          const base = color[channel];
          const delta = base - backgroundColor[channel];
          if (Math.abs(delta) > 2) {
            return Math.max(0, Math.min(255, Math.round(base + delta * 0.85)));
          }
          return Math.max(0, Math.min(255, Math.round(base * 0.2 + fallbackColor[channel] * 0.8)));
        });
      }

      function repairTransparentEdgeBleed(sourceImageData, options = {}) {
        const config = normalizedImageCleanupOptions(options);
        const backgroundColor = resolveImageCleanupBackgroundColor(config);
        const imageData = cloneImageData(sourceImageData);
        const source = cloneImageData(sourceImageData);
        const mask = createOpaqueMask(source, 8);
        const fallbackColor = averageOpaqueRgbFromImageData(source);
        const { width, height } = source;
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index] || !countTransparentNeighbors(mask, index, width, height)) continue;
          const offset = index * 4;
          const alpha = source.data[offset + 3];
          if (alpha < 8) continue;
          const color = [source.data[offset], source.data[offset + 1], source.data[offset + 2]];
          const polluted =
            backgroundMatchesCleanupColor(
              color[0],
              color[1],
              color[2],
              backgroundColor,
              Math.round(config.tolerance * 1.3),
              config.backgroundMode,
            ) ||
            (alpha < 220 &&
              colorDistanceToBackground(color[0], color[1], color[2], backgroundColor) <= config.tolerance * 2.4);
          if (!polluted) continue;
          const x = index % width;
          const y = Math.floor(index / width);
          const sampled =
            sampleNearestCleanOpaqueColor(
              source,
              mask,
              x,
              y,
              backgroundColor,
              config.tolerance,
              config.backgroundMode,
            ) || pushColorAwayFromBackground(color, backgroundColor, fallbackColor);
          imageData.data[offset] = Math.round(color[0] * 0.18 + sampled[0] * 0.82);
          imageData.data[offset + 1] = Math.round(color[1] * 0.18 + sampled[1] * 0.82);
          imageData.data[offset + 2] = Math.round(color[2] * 0.18 + sampled[2] * 0.82);
        }
        return imageData;
      }

      function shrinkAndSmoothAlphaEdge(sourceImageData) {
        const imageData = cloneImageData(sourceImageData);
        const source = sourceImageData.data;
        const mask = createOpaqueMask(sourceImageData, 8);
        const { width, height } = sourceImageData;
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index]) continue;
          const transparentNeighbors = countTransparentNeighbors(mask, index, width, height);
          if (!transparentNeighbors) continue;
          const x = index % width;
          const y = Math.floor(index / width);
          let alphaSum = 0;
          let sampleCount = 0;
          for (let py = Math.max(0, y - 1); py <= Math.min(height - 1, y + 1); py += 1) {
            for (let px = Math.max(0, x - 1); px <= Math.min(width - 1, x + 1); px += 1) {
              alphaSum += source[(py * width + px) * 4 + 3];
              sampleCount += 1;
            }
          }
          const currentAlpha = source[index * 4 + 3];
          const averageAlpha = alphaSum / Math.max(1, sampleCount);
          const targetAlpha = Math.max(0, Math.min(currentAlpha, averageAlpha * (0.88 - transparentNeighbors * 0.06)));
          imageData.data[index * 4 + 3] = targetAlpha < 6
            ? 0
            : Math.round(currentAlpha * 0.55 + targetAlpha * 0.45);
        }
        return imageData;
      }

      function supersampleAlphaEdge(sourceImageData) {
        const imageData = cloneImageData(sourceImageData);
        const source = sourceImageData.data;
        const mask = createOpaqueMask(sourceImageData, 8);
        const { width, height } = sourceImageData;
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index]) continue;
          const transparentNeighbors = countTransparentNeighbors(mask, index, width, height);
          if (!transparentNeighbors) continue;
          const x = index % width;
          const y = Math.floor(index / width);
          let coverage = 0;
          let sampleCount = 0;
          for (let py = Math.max(0, y - 1); py <= Math.min(height - 1, y + 1); py += 1) {
            for (let px = Math.max(0, x - 1); px <= Math.min(width - 1, x + 1); px += 1) {
              coverage += source[(py * width + px) * 4 + 3] / 255;
              sampleCount += 1;
            }
          }
          const currentAlpha = source[index * 4 + 3];
          const resampledAlpha = Math.round((coverage / Math.max(1, sampleCount)) * 255);
          imageData.data[index * 4 + 3] = Math.max(
            0,
            Math.min(255, Math.round(currentAlpha * 0.4 + resampledAlpha * 0.6)),
          );
        }
        return imageData;
      }

      function erodeMask(mask, width, height, steps = 1) {
        let current = mask.slice();
        for (let step = 0; step < steps; step += 1) {
          const next = current.slice();
          for (let index = 0; index < current.length; index += 1) {
            if (!current[index]) continue;
            const neighbors = fourNeighborIndices(index, width, height);
            if (neighbors.length < 4 || neighbors.some((neighbor) => !current[neighbor])) {
              next[index] = 0;
            }
          }
          current = next;
        }
        return current;
      }

      function rebuildCurveEdges(sourceImageData, options = {}) {
        const config = normalizedImageCleanupOptions(options);
        const backgroundColor = resolveImageCleanupBackgroundColor(config);
        const oldMask = createOpaqueMask(sourceImageData, 16);
        const closedMask = erodeMask(
          dilateMask(oldMask, sourceImageData.width, sourceImageData.height, 1),
          sourceImageData.width,
          sourceImageData.height,
          1,
        );
        const rebuiltMask = dilateMask(
          erodeMask(closedMask, sourceImageData.width, sourceImageData.height, 1),
          sourceImageData.width,
          sourceImageData.height,
          1,
        );
        const output = cloneImageData(sourceImageData);
        const fallbackColor = averageOpaqueRgbFromImageData(sourceImageData);
        for (let index = 0; index < rebuiltMask.length; index += 1) {
          if (!rebuiltMask[index]) {
            clearImageDataPixel(output, index);
            continue;
          }
          if (oldMask[index]) continue;
          const x = index % sourceImageData.width;
          const y = Math.floor(index / sourceImageData.width);
          const sampled =
            sampleNearestCleanOpaqueColor(
              sourceImageData,
              oldMask,
              x,
              y,
              backgroundColor,
              config.tolerance,
              config.backgroundMode,
            ) || fallbackColor;
          const offset = index * 4;
          output.data[offset] = sampled[0];
          output.data[offset + 1] = sampled[1];
          output.data[offset + 2] = sampled[2];
          output.data[offset + 3] = 220;
        }
        return supersampleAlphaEdge(shrinkAndSmoothAlphaEdge(output));
      }

      function preprocessImportedImageData(sourceImageData, options = {}) {
        const config = normalizedImageCleanupOptions(options);
        let imageData = cloneImageData(sourceImageData);
        if (config.enabled) {
          imageData = floodRemoveCornerConnectedBackground(imageData, config);
          if (config.edgeRepair) imageData = repairTransparentEdgeBleed(imageData, config);
          if (config.alphaShrink) imageData = shrinkAndSmoothAlphaEdge(imageData, config);
          if (config.supersample) imageData = supersampleAlphaEdge(imageData, config);
          if (config.curveRebuild) imageData = rebuildCurveEdges(imageData, config);
        }
        for (let index = 0; index < imageData.width * imageData.height; index += 1) {
          if (imageData.data[index * 4 + 3] < 6) {
            clearImageDataPixel(imageData, index);
          }
        }
        return {
          imageData,
          components: detectOpaqueComponentsFromImageData(imageData, 1, 16),
        };
      }

      async function loadProcessedFileImage(file, options = {}) {
        const image = await loadFileImage(file);
        const processed = preprocessImportedImageData(imageToImageData(image), options);
        return {
          image: await imageDataToImage(processed.imageData),
          imageData: processed.imageData,
          components: processed.components,
        };
      }

      function imageDataOffset(imageData, x, y) {
        return (y * imageData.width + x) * 4;
      }

      function createOpaqueMask(imageData, alphaThreshold = 16) {
        const mask = new Uint8Array(imageData.width * imageData.height);
        for (let index = 0; index < mask.length; index += 1) {
          mask[index] = imageData.data[index * 4 + 3] >= alphaThreshold ? 1 : 0;
        }
        return mask;
      }

      function maskPixelCount(mask) {
        let count = 0;
        for (let index = 0; index < mask.length; index += 1) {
          count += mask[index] ? 1 : 0;
        }
        return count;
      }

      function computeOpaqueNeighborCounts(mask, width, height) {
        const counts = new Uint8Array(mask.length);
        for (let y = 0; y < height; y += 1) {
          for (let x = 0; x < width; x += 1) {
            const index = y * width + x;
            if (!mask[index]) continue;
            let count = 0;
            for (let dy = -1; dy <= 1; dy += 1) {
              const py = y + dy;
              if (py < 0 || py >= height) continue;
              for (let dx = -1; dx <= 1; dx += 1) {
                const px = x + dx;
                if (px < 0 || px >= width) continue;
                count += mask[py * width + px] ? 1 : 0;
              }
            }
            counts[index] = count;
          }
        }
        return counts;
      }

      function computeDistanceToTransparent(mask, width, height) {
        const distance = new Int16Array(mask.length);
        distance.fill(-1);
        const queue = [];
        let cursor = 0;
        for (let index = 0; index < mask.length; index += 1) {
          if (mask[index]) continue;
          distance[index] = 0;
          queue.push(index);
        }
        while (cursor < queue.length) {
          const index = queue[cursor++];
          const x = index % width;
          const y = Math.floor(index / width);
          const nextDistance = distance[index] + 1;
          if (x > 0) {
            const neighbor = index - 1;
            if (distance[neighbor] === -1) {
              distance[neighbor] = nextDistance;
              queue.push(neighbor);
            }
          }
          if (x < width - 1) {
            const neighbor = index + 1;
            if (distance[neighbor] === -1) {
              distance[neighbor] = nextDistance;
              queue.push(neighbor);
            }
          }
          if (y > 0) {
            const neighbor = index - width;
            if (distance[neighbor] === -1) {
              distance[neighbor] = nextDistance;
              queue.push(neighbor);
            }
          }
          if (y < height - 1) {
            const neighbor = index + width;
            if (distance[neighbor] === -1) {
              distance[neighbor] = nextDistance;
              queue.push(neighbor);
            }
          }
        }
        return distance;
      }

      function dilateMask(mask, width, height, steps, limitMask = null) {
        let current = mask.slice();
        for (let step = 0; step < steps; step += 1) {
          const next = current.slice();
          for (let index = 0; index < current.length; index += 1) {
            if (!current[index]) continue;
            const x = index % width;
            const y = Math.floor(index / width);
            if (x > 0 && (!limitMask || limitMask[index - 1])) next[index - 1] = 1;
            if (x < width - 1 && (!limitMask || limitMask[index + 1])) next[index + 1] = 1;
            if (y > 0 && (!limitMask || limitMask[index - width])) next[index - width] = 1;
            if (y < height - 1 && (!limitMask || limitMask[index + width])) next[index + width] = 1;
          }
          current = next;
        }
        return current;
      }

      function removeSmallMaskRegions(mask, width, height, minPixels) {
        const result = mask.slice();
        const seen = new Uint8Array(mask.length);
        for (let index = 0; index < mask.length; index += 1) {
          if (!result[index] || seen[index]) continue;
          const region = [index];
          seen[index] = 1;
          for (let cursor = 0; cursor < region.length; cursor += 1) {
            const current = region[cursor];
            const x = current % width;
            const y = Math.floor(current / width);
            if (x > 0 && result[current - 1] && !seen[current - 1]) {
              seen[current - 1] = 1;
              region.push(current - 1);
            }
            if (x < width - 1 && result[current + 1] && !seen[current + 1]) {
              seen[current + 1] = 1;
              region.push(current + 1);
            }
            if (y > 0 && result[current - width] && !seen[current - width]) {
              seen[current - width] = 1;
              region.push(current - width);
            }
            if (y < height - 1 && result[current + width] && !seen[current + width]) {
              seen[current + width] = 1;
              region.push(current + width);
            }
          }
          if (region.length >= minPixels) continue;
          region.forEach((pixelIndex) => {
            result[pixelIndex] = 0;
          });
        }
        return result;
      }

      function maskBounds(mask, width, height) {
        let minX = width;
        let minY = height;
        let maxX = -1;
        let maxY = -1;
        let sumX = 0;
        let sumY = 0;
        let count = 0;
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index]) continue;
          const x = index % width;
          const y = Math.floor(index / width);
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
          sumX += x;
          sumY += y;
          count += 1;
        }
        if (!count) return null;
        return {
          minX,
          minY,
          maxX,
          maxY,
          width: maxX - minX + 1,
          height: maxY - minY + 1,
          centerX: sumX / count,
          centerY: sumY / count,
          count,
        };
      }

      function imageDataFromMask(sourceImageData, mask) {
        const output = new ImageData(sourceImageData.width, sourceImageData.height);
        for (let index = 0; index < mask.length; index += 1) {
          if (!mask[index]) continue;
          const offset = index * 4;
          output.data[offset] = sourceImageData.data[offset];
          output.data[offset + 1] = sourceImageData.data[offset + 1];
          output.data[offset + 2] = sourceImageData.data[offset + 2];
          output.data[offset + 3] = sourceImageData.data[offset + 3];
        }
        return output;
      }

      function registerGeneratedMaskImage(baseName, suffix, imageData) {
        const id = `${customImagePrefix}${uid(`bow-${suffix}`)}`;
        registerCustomImage(id, `${baseName}-${suffix}.png`, imageDataToDataUrl(imageData));
        return id;
      }

      function splitBowImageLayers(image) {
        const sourceImageData = imageToImageData(image);
        const { width, height } = sourceImageData;
        const opaqueMask = createOpaqueMask(sourceImageData);
        const opaqueCount = maskPixelCount(opaqueMask);
        if (!opaqueCount) throw new Error("Bow image has no opaque pixels");
        const distanceMap = computeDistanceToTransparent(opaqueMask, width, height);
        const neighborCounts = computeOpaqueNeighborCounts(opaqueMask, width, height);
        const bodySeed = new Uint8Array(opaqueMask.length);
        for (let index = 0; index < opaqueMask.length; index += 1) {
          if (!opaqueMask[index]) continue;
          if (distanceMap[index] >= 3 || neighborCounts[index] >= 8) {
            bodySeed[index] = 1;
          }
        }
        let bodyMask = dilateMask(bodySeed, width, height, 2, opaqueMask);
        if (maskPixelCount(bodyMask) < opaqueCount * 0.35) {
          bodyMask = dilateMask(bodySeed, width, height, 3, opaqueMask);
        }
        let stringMask = new Uint8Array(opaqueMask.length);
        for (let index = 0; index < opaqueMask.length; index += 1) {
          stringMask[index] = opaqueMask[index] && !bodyMask[index] ? 1 : 0;
        }
        stringMask = removeSmallMaskRegions(stringMask, width, height, Math.max(12, Math.round(height * 0.015)));
        if (maskPixelCount(stringMask) < Math.max(24, Math.round(opaqueCount * 0.03))) {
          throw new Error("Failed to isolate bow string");
        }
        stringMask = dilateMask(stringMask, width, height, 2, opaqueMask);
        for (let index = 0; index < opaqueMask.length; index += 1) {
          bodyMask[index] = opaqueMask[index] && !stringMask[index] ? 1 : 0;
        }
        const bodyStats = maskBounds(bodyMask, width, height);
        const stringStats = maskBounds(stringMask, width, height);
        if (!bodyStats || !stringStats) {
          throw new Error("Failed to split bow body and string");
        }
        return {
          bodyImageData: imageDataFromMask(sourceImageData, bodyMask),
          stringImageData: imageDataFromMask(sourceImageData, stringMask),
          bodyStats,
          stringStats,
          size: { width, height },
        };
      }

      function estimateMaterialBackground(imageData) {
        const samples = [];
        const edge = Math.min(24, imageData.width, imageData.height);
        for (let y = 0; y < edge; y += 1) {
          for (let x = 0; x < edge; x += 1) {
            const points = [
              [x, y],
              [imageData.width - 1 - x, y],
              [x, imageData.height - 1 - y],
              [imageData.width - 1 - x, imageData.height - 1 - y],
            ];
            for (const [px, py] of points) {
              const offset = imageDataOffset(imageData, px, py);
              samples.push([imageData.data[offset], imageData.data[offset + 1], imageData.data[offset + 2]]);
            }
          }
        }
        return [0, 1, 2].map((channel) => {
          const sorted = samples.map((sample) => sample[channel]).sort((a, b) => a - b);
          return sorted[Math.floor(sorted.length / 2)] || 255;
        });
      }

      function materialColorDistance(background, r, g, b) {
        const dr = r - background[0];
        const dg = g - background[1];
        const db = b - background[2];
        return Math.sqrt(dr * dr + dg * dg + db * db);
      }

      function createMaterialForegroundMask(imageData) {
        const { width, height, data } = imageData;
        const background = estimateMaterialBackground(imageData);
        const count = width * height;
        const edgeBackground = new Uint8Array(count);
        const candidateBackground = new Uint8Array(count);
        const strongBackground = new Uint8Array(count);
        const queue = [];
        let cursor = 0;

        function backgroundDistance(index) {
          const offset = index * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          return materialColorDistance(background, r, g, b);
        }

        function isBackground(index) {
          const offset = index * 4;
          const alpha = data[offset + 3];
          if (alpha < 8) return true;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          return (
            backgroundDistance(index) <= materialReplacementOptions.backgroundTolerance ||
            (r >= 235 && g >= 232 && b >= 228)
          );
        }

        function isStrongBackground(index) {
          const offset = index * 4;
          const alpha = data[offset + 3];
          if (alpha < 8) return true;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          return (
            backgroundDistance(index) <= materialReplacementOptions.backgroundTolerance * 0.65 ||
            (r >= 244 && g >= 241 && b >= 238)
          );
        }

        function push(index) {
          if (edgeBackground[index]) return;
          edgeBackground[index] = 1;
          queue.push(index);
        }

        for (let index = 0; index < count; index += 1) {
          candidateBackground[index] = isBackground(index) ? 1 : 0;
          strongBackground[index] = isStrongBackground(index) ? 1 : 0;
        }

        for (let x = 0; x < width; x += 1) {
          const top = x;
          const bottom = (height - 1) * width + x;
          if (candidateBackground[top]) push(top);
          if (candidateBackground[bottom]) push(bottom);
        }
        for (let y = 0; y < height; y += 1) {
          const left = y * width;
          const right = y * width + width - 1;
          if (candidateBackground[left]) push(left);
          if (candidateBackground[right]) push(right);
        }

        while (cursor < queue.length) {
          const index = queue[cursor++];
          const x = index % width;
          const y = Math.floor(index / width);
          const neighbors = [];
          if (x > 0) neighbors.push(index - 1);
          if (x < width - 1) neighbors.push(index + 1);
          if (y > 0) neighbors.push(index - width);
          if (y < height - 1) neighbors.push(index + width);
          for (const neighbor of neighbors) {
            if (!edgeBackground[neighbor] && candidateBackground[neighbor]) {
              push(neighbor);
            }
          }
        }

        let holeBackground = new Uint8Array(count);
        const holeSeen = new Uint8Array(count);
        const minHolePixels = Math.max(24, Math.round(count * 0.00008));
        for (let index = 0; index < count; index += 1) {
          if (!strongBackground[index] || edgeBackground[index] || holeSeen[index]) continue;
          const region = [index];
          holeSeen[index] = 1;
          let touchesEdge = false;
          for (let regionCursor = 0; regionCursor < region.length; regionCursor += 1) {
            const current = region[regionCursor];
            const x = current % width;
            const y = Math.floor(current / width);
            if (x === 0 || y === 0 || x === width - 1 || y === height - 1) touchesEdge = true;
            if (x > 0 && strongBackground[current - 1] && !edgeBackground[current - 1] && !holeSeen[current - 1]) {
              holeSeen[current - 1] = 1;
              region.push(current - 1);
            }
            if (
              x < width - 1 &&
              strongBackground[current + 1] &&
              !edgeBackground[current + 1] &&
              !holeSeen[current + 1]
            ) {
              holeSeen[current + 1] = 1;
              region.push(current + 1);
            }
            if (
              y > 0 &&
              strongBackground[current - width] &&
              !edgeBackground[current - width] &&
              !holeSeen[current - width]
            ) {
              holeSeen[current - width] = 1;
              region.push(current - width);
            }
            if (
              y < height - 1 &&
              strongBackground[current + width] &&
              !edgeBackground[current + width] &&
              !holeSeen[current + width]
            ) {
              holeSeen[current + width] = 1;
              region.push(current + width);
            }
          }
          if (touchesEdge || region.length < minHolePixels) continue;
          region.forEach((pixelIndex) => {
            holeBackground[pixelIndex] = 1;
          });
        }
        if (maskPixelCount(holeBackground)) {
          holeBackground = dilateMask(holeBackground, width, height, 1, candidateBackground);
        }

        const foreground = new Uint8Array(count);
        for (let index = 0; index < count; index += 1) {
          foreground[index] = edgeBackground[index] || holeBackground[index] || data[index * 4 + 3] < 8 ? 0 : 1;
        }
        return foreground;
      }

      function removeDarkGuideLine(imageData, options = {}) {
        const { width, height, data } = imageData;
        const count = width * height;
        const visited = new Uint8Array(count);
        const alphaThreshold = Number.isFinite(Number(options.guideAlphaThreshold))
          ? Number(options.guideAlphaThreshold)
          : 28;
        const darkThreshold = Number.isFinite(Number(options.guideDarkThreshold))
          ? Number(options.guideDarkThreshold)
          : 52;
        const maxComponentWidth = Number.isFinite(Number(options.guideMaxWidth))
          ? Number(options.guideMaxWidth)
          : Math.max(12, Math.round(width * 0.18));
        const maxComponentX = Number.isFinite(Number(options.guideMaxX))
          ? Number(options.guideMaxX)
          : Math.max(18, Math.round(width * 0.24));
        const minComponentHeight = Number.isFinite(Number(options.guideMinHeight))
          ? Number(options.guideMinHeight)
          : Math.max(48, Math.round(height * 0.35));

        function isDarkGuidePixel(index) {
          const offset = index * 4;
          const alpha = data[offset + 3];
          if (alpha < alphaThreshold) return false;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          return Math.max(r, g, b) <= darkThreshold;
        }

        for (let index = 0; index < count; index += 1) {
          if (visited[index] || !isDarkGuidePixel(index)) continue;
          const queue = [index];
          const component = [];
          visited[index] = 1;
          let minX = width;
          let maxX = 0;
          let minY = height;
          let maxY = 0;

          for (let cursor = 0; cursor < queue.length; cursor += 1) {
            const current = queue[cursor];
            component.push(current);
            const x = current % width;
            const y = Math.floor(current / width);
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);

            const neighbors = [];
            if (x > 0) neighbors.push(current - 1);
            if (x < width - 1) neighbors.push(current + 1);
            if (y > 0) neighbors.push(current - width);
            if (y < height - 1) neighbors.push(current + width);
            neighbors.forEach((neighbor) => {
              if (visited[neighbor] || !isDarkGuidePixel(neighbor)) return;
              visited[neighbor] = 1;
              queue.push(neighbor);
            });
          }

          const componentWidth = maxX - minX + 1;
          const componentHeight = maxY - minY + 1;
          const isGuideLine =
            componentWidth <= maxComponentWidth &&
            minX <= maxComponentX &&
            componentHeight >= minComponentHeight;

          if (!isGuideLine) continue;
          component.forEach((pixelIndex) => {
            data[pixelIndex * 4 + 3] = 0;
          });
        }
      }

      async function normalizeForegroundImage(image, options = {}) {
        const imageData = imageToImageData(image);
        const foreground = createMaterialForegroundMask(imageData);
        const output = new ImageData(imageData.width, imageData.height);
        for (let index = 0; index < foreground.length; index += 1) {
          if (!foreground[index]) continue;
          const offset = index * 4;
          output.data[offset] = imageData.data[offset];
          output.data[offset + 1] = imageData.data[offset + 1];
          output.data[offset + 2] = imageData.data[offset + 2];
          output.data[offset + 3] = imageData.data[offset + 3];
        }
        if (options.removeDarkGuideLine) {
          removeDarkGuideLine(output, options);
        }
        return imageDataToImage(output);
      }

      function detectMaterialComponents(imageData, minPixels = materialReplacementOptions.minPixels) {
        const { width, height } = imageData;
        const foreground = createMaterialForegroundMask(imageData);
        const seen = new Uint8Array(width * height);
        const components = [];

        for (let index = 0; index < foreground.length; index += 1) {
          if (!foreground[index] || seen[index]) continue;
          const stack = [index];
          seen[index] = 1;
          let pixels = 0;
          let minX = width;
          let minY = height;
          let maxX = 0;
          let maxY = 0;

          for (let cursor = 0; cursor < stack.length; cursor += 1) {
            const current = stack[cursor];
            const x = current % width;
            const y = Math.floor(current / width);
            pixels += 1;
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
            const neighbors = [];
            if (x > 0) neighbors.push(current - 1);
            if (x < width - 1) neighbors.push(current + 1);
            if (y > 0) neighbors.push(current - width);
            if (y < height - 1) neighbors.push(current + width);
            for (const neighbor of neighbors) {
              if (foreground[neighbor] && !seen[neighbor]) {
                seen[neighbor] = 1;
                stack.push(neighbor);
              }
            }
          }

          if (pixels >= minPixels) {
            components.push({
              pixels,
              minX,
              minY,
              maxX,
              maxY,
              width: maxX - minX + 1,
              height: maxY - minY + 1,
              cx: (minX + maxX + 1) / 2,
              cy: (minY + maxY + 1) / 2,
              pixelIndices: stack.slice(),
            });
          }
        }
        return components.sort((a, b) => b.pixels - a.pixels);
      }

      function matchMaterialReferenceSlots(referenceImageData, referenceComponents) {
        const slots = [];
        const used = new Set();
        for (const spec of materialReplacementSpecsForUnit()) {
          let best = null;
          let bestScore = Number.POSITIVE_INFINITY;
          for (const component of referenceComponents) {
            if (used.has(component)) continue;
            const widthRatio = Math.abs(component.width - spec.targetWidth) / Math.max(spec.targetWidth, 1);
            const heightRatio = Math.abs(component.height - spec.targetHeight) / Math.max(spec.targetHeight, 1);
            const score = widthRatio + heightRatio;
            if (score < bestScore) {
              best = component;
              bestScore = score;
            }
          }
          if (!best) throw new Error(`Cannot find reference slot for ${spec.id}`);
          used.add(best);
          slots.push({
            ...spec,
            reference: best,
            referenceImageSize: {
              width: referenceImageData.width,
              height: referenceImageData.height,
            },
            normalizedCenter: {
              x: best.cx / referenceImageData.width,
              y: best.cy / referenceImageData.height,
            },
          });
        }
        return slots;
      }

      function matchMaterialInputComponents(inputImageData, inputComponents, slots) {
        const matches = [];
        const scaleX = inputImageData.width / slots[0].referenceImageSize.width;
        const scaleY = inputImageData.height / slots[0].referenceImageSize.height;
        for (const slot of slots) {
          const expected = {
            minX: Math.round(slot.reference.minX * scaleX),
            minY: Math.round(slot.reference.minY * scaleY),
            maxX: Math.round(slot.reference.maxX * scaleX),
            maxY: Math.round(slot.reference.maxY * scaleY),
          };
          expected.width = expected.maxX - expected.minX + 1;
          expected.height = expected.maxY - expected.minY + 1;
          expected.cx = (expected.minX + expected.maxX + 1) / 2;
          expected.cy = (expected.minY + expected.maxY + 1) / 2;

          let best = null;
          let bestScore = Number.POSITIVE_INFINITY;
          for (const component of inputComponents) {
            const cx = component.cx / inputImageData.width;
            const cy = component.cy / inputImageData.height;
            const dx = cx - slot.normalizedCenter.x;
            const dy = cy - slot.normalizedCenter.y;
            const positionScore = Math.sqrt(dx * dx + dy * dy) * 10;
            const sizeScore =
              Math.abs(component.width / inputImageData.width - expected.width / inputImageData.width) +
              Math.abs(component.height / inputImageData.height - expected.height / inputImageData.height);
            const score = positionScore + sizeScore;
            if (score < bestScore) {
              best = component;
              bestScore = score;
            }
          }
          if (!best) throw new Error(`Cannot find input component for ${slot.id}`);

          const tooWide = best.width > expected.width * 1.35;
          const tooTall = best.height > expected.height * 1.35;
          const tooFar =
            Math.abs(best.cx - expected.cx) > expected.width * 0.9 ||
            Math.abs(best.cy - expected.cy) > expected.height * 0.9;
          const preserveComponentBounds = slot.preserveComponentBounds === true;
          const shouldFallbackToSlot = !preserveComponentBounds && (tooWide || tooTall || tooFar);
          matches.push({
            slot,
            component: shouldFallbackToSlot ? expected : best,
            mode: shouldFallbackToSlot ? "slot" : "component",
          });
        }
        return matches;
      }

      function extractMaterialPiece(sourceImageData, component, padding) {
        const minX = Math.max(0, component.minX - padding);
        const minY = Math.max(0, component.minY - padding);
        const maxX = Math.min(sourceImageData.width - 1, component.maxX + padding);
        const maxY = Math.min(sourceImageData.height - 1, component.maxY + padding);
        const output = new ImageData(maxX - minX + 1, maxY - minY + 1);
        if (Array.isArray(component?.pixelIndices) && component.pixelIndices.length) {
          for (const sourceIndex of component.pixelIndices) {
            const x = sourceIndex % sourceImageData.width;
            const y = Math.floor(sourceIndex / sourceImageData.width);
            if (x < minX || x > maxX || y < minY || y > maxY) continue;
            const outputIndex = (y - minY) * output.width + (x - minX);
            const sourceOffset = sourceIndex * 4;
            const outputOffset = outputIndex * 4;
            output.data[outputOffset] = sourceImageData.data[sourceOffset];
            output.data[outputOffset + 1] = sourceImageData.data[sourceOffset + 1];
            output.data[outputOffset + 2] = sourceImageData.data[sourceOffset + 2];
            output.data[outputOffset + 3] = sourceImageData.data[sourceOffset + 3];
          }
          return output;
        }
        const foreground = createMaterialForegroundMask(sourceImageData);
        for (let y = minY; y <= maxY; y += 1) {
          for (let x = minX; x <= maxX; x += 1) {
            const sourceIndex = y * sourceImageData.width + x;
            const outputIndex = (y - minY) * output.width + (x - minX);
            const sourceOffset = sourceIndex * 4;
            const outputOffset = outputIndex * 4;
            if (!foreground[sourceIndex]) {
              output.data[outputOffset + 3] = 0;
              continue;
            }
            output.data[outputOffset] = sourceImageData.data[sourceOffset];
            output.data[outputOffset + 1] = sourceImageData.data[sourceOffset + 1];
            output.data[outputOffset + 2] = sourceImageData.data[sourceOffset + 2];
            output.data[outputOffset + 3] = sourceImageData.data[sourceOffset + 3];
          }
        }
        return output;
      }

      function normalizeMaterialPiece(pieceImageData, width, height, padding) {
        if (pieceImageData.width === width && pieceImageData.height === height) return pieceImageData;
        const output = new ImageData(width, height);
        const drawWidth = Math.max(1, width - padding * 2);
        const drawHeight = Math.max(1, height - padding * 2);
        for (let y = 0; y < drawHeight; y += 1) {
          const sourceY = Math.min(pieceImageData.height - 1, Math.floor((y / drawHeight) * pieceImageData.height));
          for (let x = 0; x < drawWidth; x += 1) {
            const sourceX = Math.min(pieceImageData.width - 1, Math.floor((x / drawWidth) * pieceImageData.width));
            const sourceOffset = (sourceY * pieceImageData.width + sourceX) * 4;
            const outputOffset = ((y + padding) * width + (x + padding)) * 4;
            output.data[outputOffset] = pieceImageData.data[sourceOffset];
            output.data[outputOffset + 1] = pieceImageData.data[sourceOffset + 1];
            output.data[outputOffset + 2] = pieceImageData.data[sourceOffset + 2];
            output.data[outputOffset + 3] = pieceImageData.data[sourceOffset + 3];
          }
        }
        return output;
      }

      function normalizeMatchedMaterialPiece(pieceImageData, slot, padding = materialReplacementOptions.padding) {
        if (slot?.preserveExtractedSize) return pieceImageData;
        return normalizeMaterialPiece(pieceImageData, slot.targetWidth, slot.targetHeight, padding);
      }

      function detectSpearmanFistComponent(inputImageData, inputComponents, matches = []) {
        if (!inputImageData || !Array.isArray(inputComponents) || !inputComponents.length) return null;
        const occupied = new Set(matches.map((match) => match?.component).filter(Boolean));
        const minWidth = Math.max(28, Math.round(inputImageData.width * 0.035));
        const maxWidth = Math.max(minWidth, Math.round(inputImageData.width * 0.22));
        const minHeight = Math.max(28, Math.round(inputImageData.height * 0.035));
        const maxHeight = Math.max(minHeight, Math.round(inputImageData.height * 0.2));
        let best = null;
        let bestScore = Number.POSITIVE_INFINITY;
        for (const component of inputComponents) {
          if (!component || occupied.has(component)) continue;
          if (component.cx <= inputImageData.width * 0.68 || component.cy <= inputImageData.height * 0.52) continue;
          if (component.width < minWidth || component.width > maxWidth) continue;
          if (component.height < minHeight || component.height > maxHeight) continue;
          const normalizedWidth = component.width / inputImageData.width;
          const normalizedHeight = component.height / inputImageData.height;
          const score =
            (1 - component.cx / inputImageData.width) * 2.2 +
            (1 - component.cy / inputImageData.height) * 1.8 +
            normalizedWidth * 3 +
            normalizedHeight * 3;
          if (score < bestScore) {
            best = component;
            bestScore = score;
          }
        }
        return best;
      }

      function resolvePreferredSpearmanFistImage(unitType = state.currentUnitType) {
        if (unitType !== "musketeer") return null;
        const existing = state.customImages?.[spearmanFistCustomImageId];
        if (!existing?.src) return null;
        return {
          name: existing.name || "spearman-fist.png",
          src: existing.src,
        };
      }

      function findSpearmanTorsoSixNode() {
        const exact = state.nodes.find(
          (node) =>
            node &&
            node.role === "torso" &&
            !node.attachment &&
            String(node.name || "").trim() === "\u8eaf\u5e72 6",
        );
        if (exact) return exact;
        return (
          state.nodes.find(
            (node) =>
              node &&
              node.role === "torso" &&
              !node.attachment &&
              /6\s*$/.test(String(node.name || "").trim()),
          ) || null
        );
      }

      function findAttachmentAncestorByImage(node, imageKey) {
        let current = node || null;
        while (current) {
          if (current.attachment?.image === imageKey) return current;
          current = current.parentId ? state.nodes.find((item) => item.id === current.parentId) || null : null;
        }
        return null;
      }

      function findNearestAttachmentAncestor(node) {
        let current = node || null;
        while (current) {
          if (current.attachment) return current;
          current = current.parentId ? state.nodes.find((item) => item.id === current.parentId) || null : null;
        }
        return null;
      }

      function clearSpearmanFistRig() {
        const removedIds = new Set();
        state.nodes = state.nodes.filter((node) => {
          const shouldRemove = [spearmanFistBoneRole, spearmanFistPieceRole].includes(node?.role);
          if (shouldRemove) removedIds.add(node.id);
          return !shouldRemove;
        });
        if (!removedIds.size) return;
        removedIds.forEach((nodeId) => {
          delete state.timelines[nodeId];
        });
        state.nodes.forEach((node) => {
          if (!node.attachment?.skinBoneIds?.length) return;
          node.attachment = normalizeAttachment({
            ...node.attachment,
            skinBoneIds: node.attachment.skinBoneIds.filter((boneId) => !removedIds.has(boneId)),
          });
        });
        if (state.selectedNodeId && removedIds.has(state.selectedNodeId)) state.selectedNodeId = null;
        if (state.selectedPieceNodeId && removedIds.has(state.selectedPieceNodeId)) state.selectedPieceNodeId = null;
        if (state.selectedKey && removedIds.has(state.selectedKey.nodeId)) state.selectedKey = null;
        resetRuntimeCaches();
      }

      function projectSourcePointIntoNormalizedSlot(sourceRect, slot, x, y, padding = materialReplacementOptions.padding) {
        if (!sourceRect || !slot) return null;
        const paddedWidth = Math.max(1, sourceRect.width + padding * 2);
        const paddedHeight = Math.max(1, sourceRect.height + padding * 2);
        const normalizedX = (x - (sourceRect.minX - padding)) / paddedWidth;
        const normalizedY = (y - (sourceRect.minY - padding)) / paddedHeight;
        return {
          x: Math.max(0, Math.min(1, normalizedX)) * slot.targetWidth,
          y: Math.max(0, Math.min(1, normalizedY)) * slot.targetHeight,
        };
      }

      function estimateMaterialToWorldTransform(matches) {
        const samples = (matches || [])
          .map((match) => {
            const piece = state.nodes.find((node) => node.attachment?.image === match?.slot?.imageKey);
            if (!piece || !match?.component) return null;
            const center = pieceCenter(piece);
            return {
              sourceX: Number(match.component.cx),
              sourceY: Number(match.component.cy),
              worldX: Number(center.x),
              worldY: Number(center.y),
            };
          })
          .filter(
            (sample) =>
              sample &&
              Number.isFinite(sample.sourceX) &&
              Number.isFinite(sample.sourceY) &&
              Number.isFinite(sample.worldX) &&
              Number.isFinite(sample.worldY),
          );
        if (samples.length < 2) return null;

        const fitAxis = (sourceKey, targetKey) => {
          const count = samples.length;
          let sumSource = 0;
          let sumTarget = 0;
          let sumSourceTarget = 0;
          let sumSourceSquared = 0;
          samples.forEach((sample) => {
            const source = sample[sourceKey];
            const target = sample[targetKey];
            sumSource += source;
            sumTarget += target;
            sumSourceTarget += source * target;
            sumSourceSquared += source * source;
          });
          const denominator = count * sumSourceSquared - sumSource * sumSource;
          if (Math.abs(denominator) < 0.00001) return null;
          const scale = (count * sumSourceTarget - sumSource * sumTarget) / denominator;
          const offset = (sumTarget - scale * sumSource) / count;
          return { scale, offset };
        };

        const xAxis = fitAxis("sourceX", "worldX");
        const yAxis = fitAxis("sourceY", "worldY");
        if (!xAxis || !yAxis) return null;
        const transform = (sourceX, sourceY) => ({
          x: xAxis.scale * sourceX + xAxis.offset,
          y: yAxis.scale * sourceY + yAxis.offset,
        });
        transform.scaleX = xAxis.scale;
        transform.scaleY = yAxis.scale;
        return transform;
      }

      function identifyCavalryFarLegIndices(horseLegs) {
        if (!Array.isArray(horseLegs) || horseLegs.length !== 4) return [];
        const far = [];
        const rearPair = horseLegs.slice(0, 2);
        const frontPair = horseLegs.slice(2, 4);
        if (rearPair.length === 2) {
          far.push(rearPair[0].width <= rearPair[1].width ? 0 : 1);
        }
        if (frontPair.length === 2) {
          far.push(frontPair[0].width <= frontPair[1].width ? 2 : 3);
        }
        return far;
      }

      function classifyCavalryComponents(inputImageData, components) {
        if (!inputImageData || !Array.isArray(components) || components.length < 8) {
          throw new Error("\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u7ec4\u4ef6\u6570\u91cf\u4e0d\u8db3");
        }
        const horseBody = components.reduce((best, component) => (!best || component.minY < best.minY ? component : best), null);
        const remaining = components.filter((component) => component !== horseBody);
        const lowerHalf = remaining.filter((component) => component.cy > inputImageData.height * 0.45);
        const soldierWeapon =
          lowerHalf
            .filter(
              (component) =>
                component.cx > inputImageData.width * 0.72 &&
                component.height / Math.max(1, component.width) > 3,
            )
            .sort((a, b) => b.maxX - a.maxX || b.height - a.height)[0] || null;
        if (!soldierWeapon) throw new Error("\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u672a\u627e\u5230\u6b66\u5668\u7ec4\u4ef6");

        const soldierTorso =
          lowerHalf
            .filter((component) => component !== soldierWeapon)
            .sort((a, b) => b.pixels - a.pixels)[0] || null;
        if (!soldierTorso) throw new Error("\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u672a\u627e\u5230\u58eb\u5175\u8eaf\u58f3\u7ec4\u4ef6");

        const soldierRightLeg =
          lowerHalf
            .filter(
              (component) =>
                component !== soldierWeapon &&
                component !== soldierTorso &&
                component.cx < soldierTorso.cx &&
                component.minY > soldierTorso.cy,
            )
            .sort((a, b) => b.maxY - a.maxY || b.pixels - a.pixels)[0] || null;
        if (!soldierRightLeg) throw new Error("\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u672a\u627e\u5230\u58eb\u5175\u53f3\u817f\u7ec4\u4ef6");

        const soldierRightArm =
          remaining
            .filter(
              (component) =>
                component !== soldierWeapon &&
                component !== soldierTorso &&
                component !== soldierRightLeg &&
                component.cx < soldierTorso.cx &&
                component.cy > horseBody.maxY &&
                component.cy < soldierTorso.cy,
            )
            .sort((a, b) => b.pixels - a.pixels)[0] || null;
        if (!soldierRightArm) throw new Error("\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u672a\u627e\u5230\u58eb\u5175\u53f3\u81c2\u7ec4\u4ef6");

        const horseLegs = remaining
          .filter(
            (component) =>
              component !== soldierWeapon &&
              component !== soldierTorso &&
              component !== soldierRightLeg &&
              component !== soldierRightArm,
          )
          .sort((a, b) => a.cx - b.cx);
        if (horseLegs.length !== 4) {
          throw new Error(`\u9a91\u5175\u7d20\u6750\u8bc6\u522b\u5931\u8d25\uff1a\u9a6c\u817f\u7ec4\u4ef6\u6570\u91cf\u5f02\u5e38\uff08${horseLegs.length}\uff09`);
        }

        return {
          horseBody,
          horseLegs,
          horseFarLegIndices: identifyCavalryFarLegIndices(horseLegs),
          soldierTorso,
          soldierRightArm,
          soldierRightLeg,
          soldierWeapon,
        };
      }

      function createCavalryImageToWorldTransform(imageWidth, imageHeight) {
        const maxWidth = 760;
        const maxHeight = 620;
        const scale = Math.min(maxWidth / Math.max(1, imageWidth), maxHeight / Math.max(1, imageHeight));
        const offsetX = 420 - (imageWidth * scale) / 2;
        const offsetY = 24;
        return {
          scale,
          offsetX,
          offsetY,
          toWorld(x, y) {
            return {
              x: offsetX + x * scale,
              y: offsetY + y * scale,
            };
          },
        };
      }

      function snapGeneratedChildrenToParentsPreserveDirection(nodes) {
        if (!Array.isArray(nodes) || !nodes.length) return nodes;
        const nodeById = new Map(nodes.map((node) => [node.id, node]));
        const worldCache = new Map();
        const attachmentLocalCache = new Map();

        const computeWorldPose = (node, seen = new Set()) => {
          if (!node?.id) return null;
          if (worldCache.has(node.id)) return worldCache.get(node.id);
        const local = {
          x: Number(node.x) || 0,
          y: Number(node.y) || 0,
          rotation: Number(node.rotation) || 0,
          length: Math.max(4, Number(node.length) || 80),
          scaleX: Math.max(0.05, Number(node.scaleX) || 1),
          scaleY: Math.max(0.05, Number(node.scaleY) || 1),
          };
          if (seen.has(node.id) || !node.parentId) {
            const rootPose = {
              ...local,
              worldX: local.x,
              worldY: local.y,
              worldRotation: local.rotation,
              worldScaleX: local.scaleX,
              worldScaleY: local.scaleY,
            };
            worldCache.set(node.id, rootPose);
            return rootPose;
          }
          seen.add(node.id);
          const parent = nodeById.get(node.parentId);
          const parentPose = parent ? computeWorldPose(parent, seen) : null;
        if (!parentPose) {
            const fallbackPose = {
              ...local,
              worldX: local.x,
              worldY: local.y,
              worldRotation: local.rotation,
              worldScaleX: local.scaleX,
              worldScaleY: local.scaleY,
            };
            worldCache.set(node.id, fallbackPose);
            return fallbackPose;
          }
          const parentRad = (parentPose.worldRotation * Math.PI) / 180;
          const anchor = {
            x: parentPose.worldX + Math.cos(parentRad) * parentPose.length * parentPose.worldScaleX,
            y: parentPose.worldY + Math.sin(parentRad) * parentPose.length * parentPose.worldScaleY,
          };
          const px = local.x * parentPose.worldScaleX;
          const py = local.y * parentPose.worldScaleY;
          const pose = {
            ...local,
            worldX: anchor.x + px * Math.cos(parentRad) - py * Math.sin(parentRad),
            worldY: anchor.y + px * Math.sin(parentRad) + py * Math.cos(parentRad),
            worldRotation: parentPose.worldRotation + local.rotation,
            worldScaleX: parentPose.worldScaleX * local.scaleX,
            worldScaleY: parentPose.worldScaleY * local.scaleY,
          };
          worldCache.set(node.id, pose);
          return pose;
        };

        const endPointForPose = (pose) => {
          const rad = (pose.worldRotation * Math.PI) / 180;
          return {
          x: pose.worldX + Math.cos(rad) * pose.length * pose.worldScaleX,
          y: pose.worldY + Math.sin(rad) * pose.length * pose.worldScaleY,
          };
        };

        const resolveRestPartWorld = (restPart) => {
          if (!restPart) return null;
          const parentBoneId = restPart.parentBoneId ? String(restPart.parentBoneId) : null;
        if (!parentBoneId) {
            return {
              x: Number(restPart.x) || 0,
              y: Number(restPart.y) || 0,
              rotation: Number(restPart.rotation) || 0,
            };
          }
          const parentNode = nodeById.get(parentBoneId);
          const parentPose = parentNode ? computeWorldPose(parentNode) : null;
        if (!parentPose) {
            return {
              x: Number(restPart.x) || 0,
              y: Number(restPart.y) || 0,
              rotation: Number(restPart.rotation) || 0,
            };
          }
          const anchor = endPointForPose(parentPose);
          const rad = (parentPose.worldRotation * Math.PI) / 180;
          const localX = Number(restPart.x) || 0;
          const localY = Number(restPart.y) || 0;
          return {
            x: anchor.x + localX * Math.cos(rad) - localY * Math.sin(rad),
            y: anchor.y + localX * Math.sin(rad) + localY * Math.cos(rad),
            rotation: (Number(restPart.rotation) || 0) + parentPose.worldRotation,
          };
        };

        const localFromWorldByParentPose = (parentPose, world) => {
          const anchor = endPointForPose(parentPose);
          const dx = (Number(world?.x) || 0) - anchor.x;
          const dy = (Number(world?.y) || 0) - anchor.y;
        const rad = (-parentPose.worldRotation * Math.PI) / 180;
          return {
          x: (dx * Math.cos(rad) - dy * Math.sin(rad)) / (parentPose.worldScaleX || 1),
          y: (dx * Math.sin(rad) + dy * Math.cos(rad)) / (parentPose.worldScaleY || 1),
            rotation: (Number(world?.rotation) || 0) - parentPose.worldRotation,
          };
        };

        nodes.forEach((node) => computeWorldPose(node));
        nodes.forEach((node) => {
        const attachment = node?.attachment;
          const restPart = attachment?.restPart;
          const skinBoneIds = Array.isArray(attachment?.skinBoneIds) ? attachment.skinBoneIds : [];
          const targetParentBoneId = restPart?.parentBoneId || skinBoneIds[0] || null;
          if (!attachment?.fullSkin || !restPart || !targetParentBoneId) return;
          const parentNode = nodeById.get(String(targetParentBoneId));
          const parentPose = parentNode ? computeWorldPose(parentNode) : null;
          const restWorld = resolveRestPartWorld(restPart);
          if (!parentPose || !restWorld) return;
          attachmentLocalCache.set(node.id, {
            parentBoneId: String(targetParentBoneId),
            local: localFromWorldByParentPose(parentPose, restWorld),
          });
        });
        nodes.forEach((node) => {
          if (!node?.parentId) {
            node.bindPose = normalizeBindPose(node.bindPose || node);
            return;
          }
          if (node.preserveParentOffset) {
            node.bindPose = normalizeBindPose({
              ...(node.bindPose || node),
          x: Number(node.x) || 0,
          y: Number(node.y) || 0,
          rotation: Number(node.rotation) || 0,
              length: node.length,
              scaleX: node.scaleX,
              scaleY: node.scaleY,
            });
            return;
          }
          const pose = worldCache.get(node.id);
          const parentPose = worldCache.get(node.parentId);
          if (!pose || !parentPose) return;
            node.x = 0;
            node.y = 0;
          node.rotation = pose.worldRotation - parentPose.worldRotation;
          node.scaleX = (pose.worldScaleX || 1) / (parentPose.worldScaleX || 1);
          node.scaleY = (pose.worldScaleY || 1) / (parentPose.worldScaleY || 1);
          node.bindPose = normalizeBindPose({
            ...(node.bindPose || node),
            x: node.x,
            y: node.y,
            rotation: node.rotation,
            length: node.length,
            scaleX: node.scaleX,
            scaleY: node.scaleY,
          });
        });
        worldCache.clear();
        nodes.forEach((node) => computeWorldPose(node));
        nodes.forEach((node) => {
        const attachment = node?.attachment;
          const restPart = attachment?.restPart;
          const snapshot = attachmentLocalCache.get(node.id);
          if (!attachment?.fullSkin || !restPart || !snapshot) return;
          const parentNode = nodeById.get(snapshot.parentBoneId);
          const parentPose = parentNode ? computeWorldPose(parentNode) : null;
          if (!parentPose) return;
          restPart.parentBoneId = snapshot.parentBoneId;
          restPart.x = snapshot.local.x;
          restPart.y = snapshot.local.y;
          restPart.rotation = snapshot.local.rotation;
        });
        return nodes;
      }

      function componentPoint(component, nx, ny) {
        return {
          x: component.minX + component.width * nx,
          y: component.minY + component.height * ny,
        };
      }

      function computeImportedFullSkinScale(width, height, worldScale) {
        const currentMax = Math.max(1, Number(width) || 1, Number(height) || 1);
        const safeWorldScale = Math.max(0.001, Number(worldScale) || 1);
        const displayedMax = currentMax * safeWorldScale;
        const targetMax = Math.max(192, Math.min(768, Math.round(displayedMax * 3)));
        if (currentMax <= targetMax) {
          return {
            scaled: false,
            imageScale: 1,
            renderScaleMultiplier: 1,
            targetWidth: Math.max(1, Math.round(width)),
            targetHeight: Math.max(1, Math.round(height)),
          };
        }
        const imageScale = targetMax / currentMax;
        return {
          scaled: true,
          imageScale,
          renderScaleMultiplier: 1 / imageScale,
          targetWidth: Math.max(1, Math.round(width * imageScale)),
          targetHeight: Math.max(1, Math.round(height * imageScale)),
        };
      }

      function resizeImageData(imageData, targetWidth, targetHeight) {
        if (!imageData) return imageData;
        const nextWidth = Math.max(1, Math.round(targetWidth));
        const nextHeight = Math.max(1, Math.round(targetHeight));
        if (imageData.width === nextWidth && imageData.height === nextHeight) return imageData;

        const sourceCanvas = document.createElement("canvas");
        sourceCanvas.width = imageData.width;
        sourceCanvas.height = imageData.height;
        const sourceCtx = sourceCanvas.getContext("2d");
        sourceCtx.putImageData(imageData, 0, 0);

        const outputCanvas = document.createElement("canvas");
        outputCanvas.width = nextWidth;
        outputCanvas.height = nextHeight;
        const outputCtx = outputCanvas.getContext("2d");
        outputCtx.imageSmoothingEnabled = true;
        outputCtx.imageSmoothingQuality = "high";
        outputCtx.drawImage(sourceCanvas, 0, 0, nextWidth, nextHeight);
        return outputCtx.getImageData(0, 0, nextWidth, nextHeight);
      }

      function optimizeCavalryFullSkinImage(imageData, worldScale) {
        const scale = computeImportedFullSkinScale(imageData.width, imageData.height, worldScale);
        if (!scale.scaled) {
          return {
            imageData,
            renderScaleMultiplier: 1,
          };
        }
        return {
          imageData: resizeImageData(imageData, scale.targetWidth, scale.targetHeight),
          renderScaleMultiplier: scale.renderScaleMultiplier,
        };
      }

      function scaleGeneratedCavalryHorse(nodes, factor = 1.5) {
        if (!Array.isArray(nodes) || !Number.isFinite(Number(factor)) || Number(factor) === 1) return nodes;
        const scale = Number(factor);
        const horseNodeIds = new Set(
          nodes.filter((node) => String(node?.role || "").startsWith("cavalry-horse")).map((node) => node.id),
        );
        nodes.forEach((node) => {
          if (!node) return;
          const isHorseNode = horseNodeIds.has(node.id);
          const followsHorseParent = !isHorseNode && horseNodeIds.has(node.parentId) && !node.attachment;
          if (isHorseNode || followsHorseParent) {
            if (node.parentId) {
              node.x = (Number(node.x) || 0) * scale;
              node.y = (Number(node.y) || 0) * scale;
            }
            if (isHorseNode) {
              node.length = Math.max(4, (Number(node.length) || 0) * scale);
            }
            if (node.bindPose) {
              if (node.parentId) {
                node.bindPose.x = (Number(node.bindPose.x) || 0) * scale;
                node.bindPose.y = (Number(node.bindPose.y) || 0) * scale;
              }
              if (isHorseNode) {
                node.bindPose.length = Math.max(4, (Number(node.bindPose.length) || 0) * scale);
              }
            }
          }
          if (!isHorseNode || !node.attachment?.fullSkin || !node.attachment.restPart) return;
          const restPart = node.attachment.restPart;
          if (horseNodeIds.has(restPart.parentBoneId)) {
            restPart.x = (Number(restPart.x) || 0) * scale;
            restPart.y = (Number(restPart.y) || 0) * scale;
          }
          restPart.scale = Math.max(0.001, (Number(restPart.scale) || 1) * scale);
        });
        return nodes;
      }

      function alignGeneratedCavalryFrontLegs(horseLegPieces, horseLegUpperBones, horseLegComponents, transform) {
        if (!Array.isArray(horseLegPieces) || !Array.isArray(horseLegUpperBones) || !Array.isArray(horseLegComponents)) {
          return;
        }
        if (horseLegPieces.length < 4 || horseLegUpperBones.length < 4 || horseLegComponents.length < 4) {
          return;
        }
        const referenceBottom = Math.max(
          Number(horseLegComponents[0]?.maxY) || 0,
          Number(horseLegComponents[1]?.maxY) || 0,
        );
        const worldScale = Number(transform?.scale) || 1;
        [2, 3].forEach((index) => {
          const component = horseLegComponents[index];
          const piece = horseLegPieces[index];
          const upper = horseLegUpperBones[index];
          if (!component || !piece || !upper) return;
          const deltaPixels = referenceBottom - (Number(component.maxY) || 0);
          if (deltaPixels <= 0) return;
          const deltaWorld = deltaPixels * worldScale;
          piece.y = (Number(piece.y) || 0) + deltaWorld;
          if (piece.bindPose) {
            piece.bindPose.y = (Number(piece.bindPose.y) || 0) + deltaWorld;
          }
          if (piece.attachment?.restPart) {
            piece.attachment.restPart.y = (Number(piece.attachment.restPart.y) || 0) + deltaWorld;
          }
          upper.length = Math.max(4, (Number(upper.length) || 0) + deltaWorld);
          if (upper.bindPose) {
            upper.bindPose.length = Math.max(4, (Number(upper.bindPose.length) || 0) + deltaWorld);
          }
        });
      }

      function adjustGeneratedCavalryRearLegTwo(horseLegPieces, horseLegUpperBones, factor = 0.8) {
        if (!Array.isArray(horseLegPieces) || !Array.isArray(horseLegUpperBones)) return;
        if (horseLegPieces.length < 2 || horseLegUpperBones.length < 2) return;
        const piece = horseLegPieces[1];
        const upper = horseLegUpperBones[1];
        if (!piece || !upper) return;
        const nextFactor = Number(factor);
        if (!Number.isFinite(nextFactor) || nextFactor <= 0 || nextFactor >= 1) return;
        const currentLength = Number(upper.length) || 0;
        const nextLength = Math.max(4, currentLength * nextFactor);
        const delta = currentLength - nextLength;
        upper.length = nextLength;
        if (upper.bindPose) {
          upper.bindPose.length = nextLength;
        }
        piece.y = (Number(piece.y) || 0) - delta;
        if (piece.bindPose) {
          piece.bindPose.y = (Number(piece.bindPose.y) || 0) - delta;
        }
        if (piece.attachment?.restPart) {
          piece.attachment.restPart.y = (Number(piece.attachment.restPart.y) || 0) - delta;
        }
      }

      function splitCavalryHorseBodyComponent(component, imageWidth) {
        if (!component || !Array.isArray(component.pixelIndices) || component.pixelIndices.length < 2) {
          return {
            body: component,
            neckHead: null,
          };
        }
        const safeImageWidth = Math.max(1, Number(imageWidth) || 1);
        const safeWidth = Math.max(1, Number(component.width) || (Number(component.maxX) - Number(component.minX) + 1) || 1);
        const safeHeight = Math.max(1, Number(component.height) || (Number(component.maxY) - Number(component.minY) + 1) || 1);
        const buildComponent = (pixelIndices) => {
          if (!Array.isArray(pixelIndices) || !pixelIndices.length) return null;
          let minX = Number.POSITIVE_INFINITY;
          let minY = Number.POSITIVE_INFINITY;
          let maxX = Number.NEGATIVE_INFINITY;
          let maxY = Number.NEGATIVE_INFINITY;
          pixelIndices.forEach((sourceIndex) => {
            const x = sourceIndex % safeImageWidth;
            const y = Math.floor(sourceIndex / safeImageWidth);
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          });
          return {
            pixels: pixelIndices.length,
            minX,
            minY,
            maxX,
            maxY,
            width: maxX - minX + 1,
            height: maxY - minY + 1,
              cx: (minX + maxX + 1) / 2,
              cy: (minY + maxY + 1) / 2,
            pixelIndices: pixelIndices.slice(),
          };
        };
        const neckHeadPixels = [];
        const diagonalThreshold = Math.round(Math.max(1, Math.min(safeWidth - 1, safeHeight - 1) * 0.27));
        component.pixelIndices.forEach((sourceIndex) => {
          const x = sourceIndex % safeImageWidth;
          const y = Math.floor(sourceIndex / safeImageWidth);
          const localX = x - component.minX;
          const localY = y - component.minY;
          const isNeckHeadRegion = localX - localY >= diagonalThreshold;
          if (isNeckHeadRegion) {
            neckHeadPixels.push(sourceIndex);
          }
        });
        if (neckHeadPixels.length < 32) {
          return {
            body: component,
            neckHead: null,
          };
        }
        return {
          body: component,
          neckHead: buildComponent(neckHeadPixels),
        };
      }

      function buildGeneratedSoldierUpperBodyFromMaterial({
        addBone,
        addPiece,
        registerComponentImage,
        parts,
        transform,
        mountParentId,
      }) {
        const soldierTorsoImageId = registerComponentImage("soldier-torso", parts.soldierTorso);
        const soldierRightArmImageId = registerComponentImage("soldier-right-arm", parts.soldierRightArm);

        const soldierSpine1 = addBone("\u58eb\u5175\u810a\u690e 1", mountParentId, componentPoint(parts.soldierTorso, 0.46, 0.77), componentPoint(parts.soldierTorso, 0.49, 0.23), "#556e8a", "cavalry-soldier-spine");
        const soldierSpine2 = addBone("\u58eb\u5175\u810a\u690e 2", soldierSpine1.id, componentPoint(parts.soldierTorso, 0.47, 0.59), componentPoint(parts.soldierTorso, 0.5027, 0.3117), "#556e8a", "cavalry-soldier-spine");
        const soldierSpine3 = addBone("\u58eb\u5175\u810a\u690e 3", soldierSpine2.id, componentPoint(parts.soldierTorso, 0.49, 0.42), componentPoint(parts.soldierTorso, 0.525, 0.168), "#556e8a", "cavalry-soldier-spine");
        const soldierRightShoulder = addBone("\u58eb\u5175\u53f3\u80a9", soldierSpine2.id, componentPoint(parts.soldierTorso, 0.36, 0.25), componentPoint(parts.soldierTorso, 0.08, 0.21), "#556e8a", "cavalry-soldier-shoulder");
        const soldierLeftShoulder = addBone("\u58eb\u5175\u5de6\u80a9", soldierSpine2.id, componentPoint(parts.soldierTorso, 0.62, 0.25), componentPoint(parts.soldierTorso, 0.90, 0.21), "#556e8a", "cavalry-soldier-shoulder");

        const soldierTorsoPiece = addPiece("\u58eb\u5175\u8eaf\u58f3", "cavalry-soldier-torso-piece", soldierTorsoImageId, parts.soldierTorso, 80, [
          soldierSpine1.id,
          soldierSpine2.id,
          soldierSpine3.id,
          soldierRightShoulder.id,
          soldierLeftShoulder.id,
        ]);
        const soldierTorsoLift = parts.soldierTorso.height * transform.scale * 0.36;
        soldierTorsoPiece.y -= soldierTorsoLift;
        soldierTorsoPiece.bindPose.y -= soldierTorsoLift;
        soldierTorsoPiece.attachment.restPart.y -= soldierTorsoLift;

        const soldierRightArm1 = addBone("\u58eb\u5175\u53f3\u81c2 1", soldierRightShoulder.id, componentPoint(parts.soldierRightArm, 0.82, 0.08), componentPoint(parts.soldierRightArm, 0.58, 0.48), "#556e8a", "cavalry-soldier-right-arm");
        const soldierRightArm2 = addBone("\u58eb\u5175\u53f3\u81c2 2", soldierRightArm1.id, componentPoint(parts.soldierRightArm, 0.58, 0.48), componentPoint(parts.soldierRightArm, 0.49, 0.96), "#556e8a", "cavalry-soldier-right-arm");
        const soldierRightArmPiece = addPiece("\u58eb\u5175\u53f3\u81c2", "cavalry-soldier-right-arm-piece", soldierRightArmImageId, parts.soldierRightArm, 90, [
          soldierRightArm1.id,
          soldierRightArm2.id,
        ]);

        return {
          soldierSpine1,
          soldierSpine2,
          soldierSpine3,
          soldierRightShoulder,
          soldierLeftShoulder,
          soldierTorsoPiece,
          soldierRightArm1,
          soldierRightArm2,
          soldierRightArmPiece,
        };
      }

      function buildCavalryProjectFromMaterial(inputImageData, fileName = "cavalry.png") {
        const padding = materialReplacementOptions.padding;
        const components = detectMaterialComponents(inputImageData, 500);
        const parts = classifyCavalryComponents(inputImageData, components);
        const transform = createCavalryImageToWorldTransform(inputImageData.width, inputImageData.height);
        const nodes = [];
        const timelines = {};
        const customImages = {};
        const imageMeta = new Map();
        const worldInfo = new Map();
        let nodeCounter = 0;

        const nextId = (prefix) => `${prefix}-${String(nodeCounter += 1).padStart(3, "0")}`;
        const componentTopLeftWorld = (component) =>
          transform.toWorld(Math.max(0, component.minX - padding), Math.max(0, component.minY - padding));

        const addTimeline = (id) => {
          timelines[id] = [];
        };

        const registerComponentImage = (name, component) => {
          const imageData = extractMaterialPiece(inputImageData, component, padding);
          const optimized = optimizeCavalryFullSkinImage(imageData, transform.scale);
          const imageId = `${customImagePrefix}cavalry-${name}-${nextId("img")}`;
          customImages[imageId] = {
            name: `${fileName.replace(/\.[^.]+$/, "")}-${name}.png`,
            src: imageDataToDataUrl(optimized.imageData),
          };
          imageMeta.set(imageId, {
            width: optimized.imageData.width,
            height: optimized.imageData.height,
            renderScaleMultiplier: optimized.renderScaleMultiplier,
          });
          return imageId;
        };

        const addBone = (name, parentId, startSource, endSource, color, role) => {
          const id = nextId("bone");
          const startWorld = transform.toWorld(startSource.x, startSource.y);
          const endWorld = transform.toWorld(endSource.x, endSource.y);
          const worldRotation = (Math.atan2(endWorld.y - startWorld.y, endWorld.x - startWorld.x) * 180) / Math.PI;
          let localX = startWorld.x;
          let localY = startWorld.y;
          let rotation = worldRotation;
          if (parentId) {
            const parent = worldInfo.get(parentId);
            const anchor = parent.end;
            const dx = startWorld.x - anchor.x;
            const dy = startWorld.y - anchor.y;
            const rad = (-parent.rotation * Math.PI) / 180;
            localX = dx * Math.cos(rad) - dy * Math.sin(rad);
            localY = dx * Math.sin(rad) + dy * Math.cos(rad);
            rotation = worldRotation - parent.rotation;
          }
          const length = Math.max(4, Math.hypot(endWorld.x - startWorld.x, endWorld.y - startWorld.y));
          const node = {
            id,
            name,
            parentId,
            x: localX,
            y: localY,
            rotation,
            length,
            scaleX: 1,
            scaleY: 1,
            color,
            visible: true,
            role,
            bindPose: {
              x: localX,
              y: localY,
              rotation,
              length,
              scaleX: 1,
              scaleY: 1,
            },
            attachment: null,
          };
          nodes.push(node);
          addTimeline(id);
          worldInfo.set(id, {
            start: startWorld,
            end: endWorld,
            rotation: worldRotation,
          });
          return node;
        };

        const addPiece = (name, role, imageId, component, layer, skinBoneIds) => {
          const id = nextId("piece");
          const image = imageMeta.get(imageId);
          const topLeft = componentTopLeftWorld(component);
          const node = {
            id,
            name,
            parentId: null,
            x: topLeft.x,
            y: topLeft.y,
            rotation: 0,
            length: 4,
            scaleX: 1,
            scaleY: 1,
            color: "#8bd17c",
            visible: true,
            role,
            bindPose: {
              x: topLeft.x,
              y: topLeft.y,
              rotation: 0,
              length: 4,
              scaleX: 1,
              scaleY: 1,
            },
            attachment: normalizeAttachment({
              image: imageId,
              width: image.width,
              alpha: 1,
              layer,
              meshCols: 6,
              meshRows: 18,
              fullSkin: true,
              skinBoneIds,
              restPart: {
                partId: id,
                x: topLeft.x,
                y: topLeft.y,
                scale: transform.scale * (image.renderScaleMultiplier || 1),
                rotation: 0,
                parentBoneId: null,
                anchorX: 0,
                anchorY: 0,
              },
            }),
          };
          nodes.push(node);
          addTimeline(id);
          return node;
        };

        const { body: horseBodyComponent, neckHead: horseNeckHeadComponent } = splitCavalryHorseBodyComponent(parts.horseBody, inputImageData.width);
        const horseBodyImageId = registerComponentImage("horse-body", horseBodyComponent);
        const horseNeckHeadImageId = horseNeckHeadComponent ? registerComponentImage("horse-neck-head", horseNeckHeadComponent) : null;
        const horseLegImageIds = parts.horseLegs.map((component, index) => registerComponentImage(`horse-leg-${index + 1}`, component));
        const soldierRightLegImageId = registerComponentImage("soldier-right-leg", parts.soldierRightLeg);
        const soldierWeaponImageId = registerComponentImage("soldier-weapon", parts.soldierWeapon);

        const horseBody1LeftAnchor = addBone("\u9a6c\u8eab 1 \u5de6\u951a\u70b9", null, componentPoint(parts.horseBody, 0.16, 0.62), componentPoint(parts.horseBody, 0.18, 0.62), "#8b6a45", "cavalry-horse-anchor");
        const horseBody1 = addBone("\u9a6c\u8eab 1", horseBody1LeftAnchor.id, componentPoint(parts.horseBody, 0.18, 0.62), componentPoint(parts.horseBody, 0.28, 0.61), "#8b6a45", "cavalry-horse-body");
        const horseBody2 = addBone("\u9a6c\u8eab 2", horseBody1.id, componentPoint(parts.horseBody, 0.28, 0.61), componentPoint(parts.horseBody, 0.58, 0.58), "#8b6a45", "cavalry-horse-body");
        const horseBody3 = addBone("\u9a6c\u8eab 3", horseBody2.id, componentPoint(parts.horseBody, 0.58, 0.58), componentPoint(parts.horseBody, 0.65, 0.54), "#8b6a45", "cavalry-horse-body");
        const horseNeck1 = addBone("\u9a6c\u8116\u5b50 1", horseBody3.id, componentPoint(parts.horseBody, 0.65, 0.54), componentPoint(parts.horseBody, 0.81, 0.36), "#8b6a45", "cavalry-horse-neck");
        const horseNeck2 = addBone("\u9a6c\u8116\u5b50 2", horseNeck1.id, componentPoint(parts.horseBody, 0.81, 0.36), componentPoint(parts.horseBody, 0.82, 0.22), "#8b6a45", "cavalry-horse-neck");
        const horseHead1 = addBone("\u9a6c\u5934 1", horseNeck2.id, componentPoint(parts.horseBody, 0.82, 0.22), componentPoint(parts.horseBody, 0.97, 0.29), "#8b6a45", "cavalry-horse-head");
        horseBody1LeftAnchor.visible = false;
        const addHorseContourAnchor = (name, parentNode, startNx, startNy, endNx, endNy) => {
          const anchor = addBone(
            name,
            parentNode.id,
            componentPoint(parts.horseBody, startNx, startNy),
            componentPoint(parts.horseBody, endNx, endNy),
            "#8b6a45",
            "cavalry-horse-head-anchor",
          );
          anchor.visible = false;
          anchor.preserveParentOffset = true;
          return anchor;
        };
        const horseHeadContourBones = [
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 1", horseNeck1, 0.70, 0.44, 0.75, 0.39),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 2", horseNeck1, 0.73, 0.52, 0.79, 0.46),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 3", horseNeck2, 0.79, 0.31, 0.83, 0.23),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 4", horseHead1, 0.84, 0.19, 0.89, 0.18),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 5", horseHead1, 0.87, 0.34, 0.92, 0.37),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 6", horseHead1, 0.91, 0.24, 0.97, 0.22),
          addHorseContourAnchor("\u9a6c\u5934\u8f6e\u5ed3 7", horseHead1, 0.91, 0.33, 0.97, 0.31),
        ];
        const sharedHorseHeadSkinBoneIds = [
          horseBody1.id,
          horseBody2.id,
          horseBody3.id,
          horseNeck1.id,
          horseNeck2.id,
          horseHead1.id,
          ...horseHeadContourBones.map((bone) => bone.id),
        ];
        const horseBodyPiece = addPiece("\u9a6c\u8eab", "cavalry-horse-piece", horseBodyImageId, horseBodyComponent, 30, sharedHorseHeadSkinBoneIds);
        horseBodyPiece.attachment.meshCols = 6;
        horseBodyPiece.attachment.meshRows = 18;
        if (horseNeckHeadImageId && horseNeckHeadComponent) {
          const horseNeckHeadPiece = addPiece(
            "\u9a6c\u8116\u5b50\u5230\u9a6c\u5934",
            "cavalry-horse-neck-piece",
            horseNeckHeadImageId,
            horseNeckHeadComponent,
            85,
            sharedHorseHeadSkinBoneIds,
          );
          horseNeckHeadPiece.attachment.meshCols = 5;
          horseNeckHeadPiece.attachment.meshRows = 14;
        }

        const horseBody2CenterMount = addBone("\u9a6c\u8eab 2 \u4e2d\u5fc3\u8282\u70b9", horseBody2.id, componentPoint(parts.horseBody, 0.43, 0.595), componentPoint(parts.horseBody, 0.4301, 0.595), "#8b6a45", "cavalry-horse-mount");
        horseBody2CenterMount.preserveParentOffset = true;
        const horseLegRoots = [horseBody1LeftAnchor.id, horseBody1.id, horseBody2.id, horseBody3.id];
        const horseLegUpperBones = [];
        const horseLegPieces = parts.horseLegs.map((component, index) => {
          const bend = index < 2 ? -1 : 1;
          const upper = addBone(`\u9a6c\u817f ${index + 1}-\u5927\u817f`, horseLegRoots[index], componentPoint(component, 0.5, 0.04), componentPoint(component, 0.5 + bend * 0.08, 0.42), "#7c6040", "cavalry-horse-leg");
          horseLegUpperBones.push(upper);
          const lower = addBone(`\u9a6c\u817f ${index + 1}-\u5c0f\u817f`, upper.id, componentPoint(component, 0.5 + bend * 0.08, 0.42), componentPoint(component, 0.5 + bend * 0.04, 0.78), "#7c6040", "cavalry-horse-leg");
          const hoof = addBone(`\u9a6c\u817f ${index + 1}-\u9a6c\u8e44`, lower.id, componentPoint(component, 0.5 + bend * 0.04, 0.78), componentPoint(component, 0.5, 0.98), "#7c6040", "cavalry-horse-hoof");
          const layer = parts.horseFarLegIndices.includes(index) ? 20 : 40;
          return addPiece(`\u9a6c\u817f ${index + 1}`, "cavalry-horse-leg-piece", horseLegImageIds[index], component, layer, [
            upper.id,
            lower.id,
            hoof.id,
          ]);
        });
        alignGeneratedCavalryFrontLegs(horseLegPieces, horseLegUpperBones, parts.horseLegs, transform);
        adjustGeneratedCavalryRearLegTwo(horseLegPieces, horseLegUpperBones, 0.8);
        const soldierUpperBody = buildGeneratedSoldierUpperBodyFromMaterial({
          addBone,
          addPiece,
          registerComponentImage,
          parts,
          transform,
          mountParentId: horseBody2CenterMount.id,
        });
        const { soldierSpine1, soldierRightArm2 } = soldierUpperBody;

        const soldierRightLeg1 = addBone("\u58eb\u5175\u53f3\u817f 1", soldierSpine1.id, componentPoint(parts.soldierRightLeg, 0.82, 0.12), componentPoint(parts.soldierRightLeg, 0.30, 0.82), "#556e8a", "cavalry-soldier-right-leg");
        const soldierRightLeg2 = addBone("\u58eb\u5175\u53f3\u817f 2", soldierRightLeg1.id, componentPoint(parts.soldierRightLeg, 0.56, 0.47), componentPoint(parts.soldierRightLeg, 0.46, 0.82), "#556e8a", "cavalry-soldier-right-leg");
        const soldierRightLeg3 = addBone("\u58eb\u5175\u53f3\u817f 3", soldierRightLeg2.id, componentPoint(parts.soldierRightLeg, 0.46, 0.82), componentPoint(parts.soldierRightLeg, 0.75, 0.96), "#556e8a", "cavalry-soldier-right-foot");
        const soldierRightLegPiece = addPiece("\u58eb\u5175\u53f3\u817f", "cavalry-soldier-right-leg-piece", soldierRightLegImageId, parts.soldierRightLeg, 70, [
          soldierRightLeg1.id,
          soldierRightLeg2.id,
          soldierRightLeg3.id,
        ]);
        const soldierRightLeg1ExtraDrop = parts.soldierRightLeg.height * transform.scale * 0.35;
        soldierRightLegPiece.y += soldierRightLeg1ExtraDrop;
        soldierRightLegPiece.bindPose.y += soldierRightLeg1ExtraDrop;
        soldierRightLegPiece.attachment.restPart.y += soldierRightLeg1ExtraDrop;
        const soldierWeaponBone = addBone("\u58eb\u5175\u6b66\u5668", soldierRightArm2.id, componentPoint(parts.soldierWeapon, 0.55, 0.08), componentPoint(parts.soldierWeapon, 0.42, 0.96), "#f5c84b", "sword");
        addPiece("\u58eb\u5175\u6b66\u5668", "cavalry-soldier-weapon-piece", soldierWeaponImageId, parts.soldierWeapon, 95, [
          soldierWeaponBone.id,
        ]);
        snapGeneratedChildrenToParentsPreserveDirection(nodes);
        scaleGeneratedCavalryHorse(nodes, 1.5);

        return {
          name: "cavalry",
          fps: 36,
          duration: 95,
          selectedActionId: null,
          nodes,
          timelines,
          actions: [],
          customImages,
        };
      }

      async function installSpearmanFistRigFromMaterial(inputImageData, inputComponents, matches) {
        if (state.currentUnitType !== "spearman" && state.currentUnitType !== "musketeer") return false;
        const fistCandidateComponents = detectMaterialComponents(
          inputImageData,
          Math.max(12, Math.min(180, Math.round(materialReplacementOptions.minPixels * 0.08))),
        );
        const fistComponent = detectSpearmanFistComponent(inputImageData, fistCandidateComponents, matches);
        clearSpearmanFistRig();
        if (!fistComponent) return false;
        const torsoSixNode = findSpearmanTorsoSixNode();
        const attachmentOwnerNode = torsoSixNode ? findNearestAttachmentAncestor(torsoSixNode) : null;
        const attachmentOwnerMatch = matches.find(
          (match) => match?.slot?.imageKey && match.slot.imageKey === attachmentOwnerNode?.attachment?.image,
        );
        const attachmentOwnerRestPart =
          attachmentOwnerNode?.attachment?.fullSkin && attachmentOwnerNode.attachment.restPart
            ? resolveRestPartTransform(attachmentOwnerNode.attachment.restPart, false) ||
              attachmentOwnerNode.attachment.restPart
            : null;
        const ownerPixel = attachmentOwnerMatch
          ? projectSourcePointIntoNormalizedSlot(
              attachmentOwnerMatch.component,
              attachmentOwnerMatch.slot,
              fistComponent.cx,
              fistComponent.cy,
            )
          : null;
        const materialToWorld = estimateMaterialToWorldTransform(matches);
        if (!torsoSixNode) return false;
        const fistCenterWorld =
          attachmentOwnerMatch && attachmentOwnerRestPart && ownerPixel
            ? imagePixelToRestWorld(
                attachmentOwnerRestPart,
                {
                  width: attachmentOwnerMatch.slot.targetWidth,
                  height: attachmentOwnerMatch.slot.targetHeight,
                },
                ownerPixel.x,
                ownerPixel.y,
              )
            : materialToWorld
              ? materialToWorld(fistComponent.cx, fistComponent.cy)
              : null;
        if (!fistCenterWorld) return false;
        const torsoPose = worldPose(torsoSixNode);
        const fistEndWorld = { x: fistCenterWorld.x + 16, y: fistCenterWorld.y };
        const preferredFistImage = resolvePreferredSpearmanFistImage();
        if (preferredFistImage?.src) {
          registerCustomImage(
            spearmanFistCustomImageId,
            preferredFistImage.name,
            preferredFistImage.src,
          );
        } else {
          const fistImageData = extractMaterialPiece(inputImageData, fistComponent, materialReplacementOptions.padding);
          registerCustomImage(
            spearmanFistCustomImageId,
            "spearman-fist.png",
            imageDataToDataUrl(fistImageData),
          );
          warriorImages[spearmanFistCustomImageId] = await imageDataToImage(fistImageData);
        }

        const fistBone = createBindingBone(
          "spearman_fist",
          fistCenterWorld,
          fistEndWorld,
          "#d4907a",
          spearmanFistBoneRole,
          torsoSixNode,
          torsoPose,
        );
        fistBone.lockedTransform = true;
        fistBone.bindPose = {
          ...fistBone.bindPose,
          x: fistBone.x,
          y: fistBone.y,
          rotation: fistBone.rotation,
          length: fistBone.length,
        };

        const fistWorldScale =
          (Math.abs(materialToWorld.scaleX || 0) + Math.abs(materialToWorld.scaleY || 0)) / 2 || 1;
        const fistRestPart = {
          x: 0,
          y: 0,
          scale:
            attachmentOwnerRestPart?.scale && attachmentOwnerMatch
              ? Math.max(0.001, attachmentOwnerRestPart.scale)
              : Math.max(0.001, fistWorldScale),
          rotation: 0,
          anchorX: 0.5,
          anchorY: 0.5,
          parentBoneId: fistBone.id,
        };
        const fistPiece = createGeneratedPieceNode(
          "spearman_fist",
          spearmanFistCustomImageId,
          fistRestPart,
          (attachmentOwnerNode?.attachment?.layer ??
            Math.max(...state.nodes.map((node) => node.attachment?.layer || 0), 0)) + 1,
          [fistBone.id],
        );
        fistPiece.role = spearmanFistPieceRole;
        fistPiece.lockedTransform = true;
        state.nodes.push(fistBone, fistPiece);
        state.timelines[fistBone.id] = [];
        state.timelines[fistPiece.id] = [];
        resetRuntimeCaches();
        return true;
      }

      async function applyMaterialReplacement(file) {
        if (!file) return;
        el.replaceMaterialBtn.disabled = true;
        toast("Analyzing material and replacing...");
        try {
          if (state.currentUnitType === "cavalry") {
            const inputImage = await loadFileImage(file);
            const inputImageData = imageToImageData(inputImage);
            const project = buildCavalryProjectFromMaterial(inputImageData, file.name);
            applyProjectData(project, { unitType: "cavalry" });
            drawStage();
            toast("Built cavalry rig and replaced material.");
            return;
          }
          const [referenceImage, inputImage] = await Promise.all([
            loadImage(materialReferencePath),
            loadFileImage(file),
          ]);
          const referenceImageData = imageToImageData(referenceImage);
          const inputImageData = imageToImageData(inputImage);
          const referenceComponents = detectMaterialComponents(referenceImageData);
          const inputComponents = detectMaterialComponents(inputImageData);
          const slots = matchMaterialReferenceSlots(referenceImageData, referenceComponents);
          const matches = matchMaterialInputComponents(inputImageData, inputComponents, slots);
          for (const match of matches) {
            const extracted = extractMaterialPiece(inputImageData, match.component, materialReplacementOptions.padding);
            const normalized = normalizeMatchedMaterialPiece(extracted, match.slot, materialReplacementOptions.padding);
            warriorImages[match.slot.imageKey] = await imageDataToImage(normalized);
          }
          await installSpearmanFistRigFromMaterial(inputImageData, inputComponents, matches);
          drawStage();
          toast(`Material replacement completed: ${matches.length} components matched.`);
        } catch (error) {
          toast(error instanceof Error ? error.message : String(error));
        } finally {
          el.replaceMaterialBtn.disabled = false;
          el.materialInput.value = "";
        }
      }

      function key(nodeId, frame, patch = {}) {
        const node = state?.nodes?.find((item) => item.id === nodeId);
        const base = node || {
          x: 0,
          y: 0,
          rotation: 0,
          length: 80,
          scaleX: 1,
          scaleY: 1,
        };
        return {
          frame,
          x: patch.x ?? base.x,
          y: patch.y ?? base.y,
          rotation: patch.rotation ?? base.rotation,
          length: patch.length ?? base.length,
          scaleX: patch.scaleX ?? base.scaleX,
          scaleY: patch.scaleY ?? base.scaleY,
          visible: patch.visible ?? base.visible !== false,
          ...(typeof patch.attachmentImage === "string" && patch.attachmentImage.trim()
            ? { attachmentImage: patch.attachmentImage.trim() }
            : {}),
        };
      }

      function uid(prefix) {
        return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
      }

      function uniqueNodeId(baseId) {
        const cleanBase = String(baseId || "node").trim() || "node";
        const used = new Set(state.nodes.map((node) => node.id));
        if (!used.has(cleanBase)) return cleanBase;
        let index = 2;
        while (used.has(`${cleanBase}-${index}`)) index += 1;
        return `${cleanBase}-${index}`;
      }

      function selectedNode() {
        return state.nodes.find((node) => node.id === state.selectedNodeId) || state.nodes[0];
      }

      function independentEditableBones() {
        return state.nodes.filter(
          (node) => node && !node.attachment && !node.parentId && !isTransformLockedNode(node),
        );
      }

      function renderIndependentBonePicker() {
        if (!el.independentBoneRow || !el.independentBoneSelect) return;
        const binding = isBindingMode();
        const bones = binding ? independentEditableBones() : [];
        el.independentBoneRow.hidden = !binding || !bones.length;
        el.independentBoneSelect.innerHTML = "";
        el.independentBoneSelect.disabled = !binding || !bones.length;
        bones.forEach((bone) => {
          const option = document.createElement("option");
          option.value = bone.id;
          option.textContent = bone.name;
          option.selected = bone.id === selectedNode()?.id;
          el.independentBoneSelect.appendChild(option);
        });
      }

      function attachmentEditNode(node = selectedNode()) {
        if (!node) return null;
        if (node.attachment) return node;
        return (
          state.nodes.find(
            (item) => item.attachment?.segments && item.attachment.chainTo === node.id,
          ) || node
        );
      }

      function attachmentEditContext(node = selectedNode()) {
        const owner = attachmentEditNode(node);
        if (!owner?.attachment) return { owner, lower: false };
        return { owner, lower: owner.id !== node?.id && owner.attachment.chainTo === node?.id };
      }

      function selectedAttachmentView(node = selectedNode()) {
        const context = attachmentEditContext(node);
        if (!context.owner?.attachment) return null;
        return context.lower
          ? { ...context.owner.attachment, ...(context.owner.attachment.lower || {}) }
          : context.owner.attachment;
      }

      function attachmentImageVariants(attachmentView = selectedAttachmentView()) {
        if (!attachmentView) return [];
        const seen = new Set();
        const result = [];
        [attachmentView.image, ...(Array.isArray(attachmentView.imageVariants) ? attachmentView.imageVariants : [])]
          .map((value) => String(value || "").trim())
          .filter(Boolean)
          .forEach((value) => {
            if (seen.has(value)) return;
            seen.add(value);
            result.push(value);
          });
        return result;
      }

      function availableLegAssetOptions() {
        const options = Array.isArray(window.__SPINE_LEG_ASSET_OPTIONS) ? window.__SPINE_LEG_ASSET_OPTIONS : [];
        return [...new Set(options.map((value) => String(value || "").trim()).filter(Boolean))];
      }

      function attachmentImageKeys(node) {
        return (state.timelines[node?.id] || []).filter((item) => typeof item.attachmentImage === "string" && item.attachmentImage);
      }

      function attachmentImageKeyAtFrame(node, frame = state.currentFrame) {
        const currentFrame = Math.round(frame);
        return attachmentImageKeys(node).find((item) => item.frame === currentFrame) || null;
      }

      function getAttachmentImageForFrame(node, frame = state.currentFrame) {
        const attachment = node?.attachment;
        if (!attachment) return "";
        const defaultImage = String(attachment.image || "");
        const variants = attachmentImageVariants(attachment);
        const keys = attachmentImageKeys(node)
          .filter((item) => item.frame <= frame)
          .sort((a, b) => a.frame - b.frame);
        const replacement = keys.length ? String(keys[keys.length - 1].attachmentImage || "") : "";
        if (replacement && (!variants.length || variants.includes(replacement))) return replacement;
        return defaultImage;
      }

      function clampFrame(frame) {
        return Math.max(0, Math.min(state.duration, Math.round(frame)));
      }

      function sortedNodes() {
        const result = [];
        const walk = (parentId, depth) => {
          state.nodes
            .filter((node) => node.parentId === parentId)
            .forEach((node) => {
              result.push({ ...node, depth });
              walk(node.id, depth + 1);
            });
        };
        walk(null, 0);
        state.nodes
          .filter((node) => !result.some((item) => item.id === node.id))
          .forEach((node) => result.push({ ...node, depth: 0 }));
        return result;
      }

      function sortedNodeRefs() {
        return sortedNodes()
          .map((node) => cachedNodeById(node.id))
          .filter(Boolean);
      }

      function isBindingMode() {
        return state.workspaceMode === "binding";
      }

      function getLocalPose(node, frame = state.currentFrame) {
        const override = ignorePoseOverrides ? null : poseOverrides.get(node.id);
        if (override) return BowRigController.enrichPose(node, { ...node, ...override });
        if (isBindingMode()) return getRestLocalPose(node);
        const keys = [...(state.timelines[node.id] || [])].sort((a, b) => a.frame - b.frame);
        if (keys.length === 0) return BowRigController.enrichPose(node, { ...node });
        const exact = keys.find((item) => item.frame === frame);
        if (exact) return BowRigController.enrichPose(node, { ...node, ...exact });
        if (keys.length === 1) return BowRigController.enrichPose(node, { ...node, ...keys[0] });
        const before = [...keys].reverse().find((item) => item.frame < frame);
        const after = keys.find((item) => item.frame > frame);
        if (!before) {
          return BowRigController.enrichPose(node, {
            ...node,
            ...keys[0],
            visible: node.visible !== false,
          });
        }
        if (!after) {
          const start = keys.find((item) => item.frame === 0) || keys[0];
          const loopEndFrame = state.duration + 1;
          const span = Math.max(1, loopEndFrame - before.frame);
          const t = Math.max(0, Math.min(1, (frame - before.frame) / span));
          return interpolateLocalPose(node, before, start, t);
        }
        const arrowPiece = arrowPieceForNode(node);
        const slashFxPiece = slashFxPieceForNode(node);
        const parentChange =
          arrowParentChangeBetweenFrames(arrowPiece, before.frame, after.frame) ||
          slashFxParentChangeBetweenFrames(slashFxPiece, before.frame, after.frame);
        if (parentChange) {
          if (frame < parentChange.frame) {
            return BowRigController.enrichPose(node, { ...node, ...before });
          }
          return BowRigController.enrichPose(node, { ...node, ...after });
        }
        const t = (frame - before.frame) / (after.frame - before.frame);
        return interpolateLocalPose(node, before, after, t);
      }

      function interpolateLocalPose(node, before, after, t) {
        return BowRigController.interpolatePose(node, before, after, t, {
          ...node,
          x: lerp(before.x, after.x, t),
          y: lerp(before.y, after.y, t),
          rotation: lerpAngle(before.rotation, after.rotation, t),
          length: lerp(before.length, after.length, t),
          scaleX: lerp(before.scaleX, after.scaleX, t),
          scaleY: lerp(before.scaleY, after.scaleY, t),
          visible:
            typeof before?.visible === "boolean"
              ? before.visible
              : typeof after?.visible === "boolean"
                ? after.visible
                : node.visible !== false,
        });
      }

      function isNodeVisibleAtFrame(node, frame = state.currentFrame) {
        if (!node) return false;
        if (isBindingMode()) return true;
        const arrowPiece = arrowPieceForNode(node);
        if (arrowPiece) return arrowVisibilityAtFrame(arrowPiece, frame);
        const slashFxPiece = slashFxPieceForNode(node);
        if (slashFxPiece) {
          if (node.id === state.selectedNodeId || slashFxPiece.id === state.selectedPieceNodeId) return true;
          return slashFxAlphaAtFrame(slashFxPiece, frame) > 0.001;
        }
        return true;
      }

      function isSpecialAnchorNode(node) {
        return node?.role === "cavalry-horse-head-anchor";
      }

      function isEditableBoneNode(node) {
        return Boolean(node && node.role !== "piece");
      }

      function isCanvasVisibleNode(node, frame = state.currentFrame) {
        if (!isEditableBoneNode(node) || !isNodeVisibleAtFrame(node, frame)) return false;
        if (isSpecialAnchorNode(node) && !state.showSpecialAnchorBones) return false;
        return true;
      }

      function lerp(a, b, t) {
        return a + (b - a) * t;
      }

      function lerpAngle(a, b, t) {
        let diff = ((b - a + 180) % 360) - 180;
        if (diff < -180) diff += 360;
        return a + diff * t;
      }

      function boneParentAnchor(node, parentPose) {
        return node?.parentEndpoint === "start"
          ? { x: parentPose.worldX, y: parentPose.worldY }
          : endPoint(parentPose);
      }

      function worldPose(node, frame = state.currentFrame, seen = new Set()) {
        if (seen.has(node.id)) return getLocalPose(node, frame);
        seen.add(node.id);
        const local = getLocalPose(node, frame);
        const effectiveParentId = effectiveParentIdForNode(node, frame);
        if (!effectiveParentId) {
          return {
            ...local,
            worldX: local.x,
            worldY: local.y,
            worldRotation: local.rotation,
            worldScaleX: local.scaleX,
            worldScaleY: local.scaleY,
          };
        }
        const parent = cachedNodeById(effectiveParentId);
        if (!parent) {
          return {
            ...local,
            worldX: local.x,
            worldY: local.y,
            worldRotation: local.rotation,
            worldScaleX: local.scaleX,
            worldScaleY: local.scaleY,
          };
        }
        const p = worldPose(parent, frame, seen);
        const anchor = boneParentAnchor(node, p);
        const worldRotation = p.worldRotation + local.rotation;
        const worldScaleX = p.worldScaleX * local.scaleX;
        const worldScaleY = p.worldScaleY * local.scaleY;
        if (isTempParentBoundArrowCarrier(node, frame)) {
          const gripLocal = arrowGripLocalForPiece(arrowPieceForNode(node));
          if (gripLocal) {
            const gripRad = (worldRotation * Math.PI) / 180;
            const gripOffsetX =
              gripLocal.x * worldScaleX * Math.cos(gripRad) - gripLocal.y * worldScaleY * Math.sin(gripRad);
            const gripOffsetY =
              gripLocal.x * worldScaleX * Math.sin(gripRad) + gripLocal.y * worldScaleY * Math.cos(gripRad);
            return {
              ...local,
              worldX: anchor.x - gripOffsetX,
              worldY: anchor.y - gripOffsetY,
              worldRotation,
              worldScaleX,
              worldScaleY,
            };
          }
        }
        if (isTempParentBoundSlashFxCarrier(node, frame)) {
          const gripLocal = slashFxGripLocalForPiece(slashFxPieceForNode(node));
          if (gripLocal) {
            const gripRad = (worldRotation * Math.PI) / 180;
            const gripOffsetX =
              gripLocal.x * worldScaleX * Math.cos(gripRad) - gripLocal.y * worldScaleY * Math.sin(gripRad);
            const gripOffsetY =
              gripLocal.x * worldScaleX * Math.sin(gripRad) + gripLocal.y * worldScaleY * Math.cos(gripRad);
            return {
              ...local,
              worldX: anchor.x - gripOffsetX,
              worldY: anchor.y - gripOffsetY,
              worldRotation,
              worldScaleX,
              worldScaleY,
            };
          }
        }
        const rad = (p.worldRotation * Math.PI) / 180;
        const px = local.x * p.worldScaleX;
        const py = local.y * p.worldScaleY;
        const rotatedX = px * Math.cos(rad) - py * Math.sin(rad);
        const rotatedY = px * Math.sin(rad) + py * Math.cos(rad);
        return {
          ...local,
          worldX: anchor.x + rotatedX,
          worldY: anchor.y + rotatedY,
          worldRotation,
          worldScaleX,
          worldScaleY,
        };
      }

      function getRestLocalPose(node) {
        if (!node) {
          return {
            x: 0,
            y: 0,
            rotation: 0,
            length: 80,
            scaleX: 1,
            scaleY: 1,
          };
        }
        return { ...node, ...(node.bindPose || {}) };
      }

      function restWorldPose(node, seen = new Set()) {
        if (!node) {
          return {
            x: 0,
            y: 0,
            rotation: 0,
            length: 80,
            scaleX: 1,
            scaleY: 1,
            worldX: 0,
            worldY: 0,
            worldRotation: 0,
            worldScaleX: 1,
            worldScaleY: 1,
          };
        }
        if (seen.has(node.id)) return getRestLocalPose(node);
        seen.add(node.id);
        const local = getRestLocalPose(node);
        if (!node.parentId) {
          return {
            ...local,
            worldX: local.x,
            worldY: local.y,
            worldRotation: local.rotation,
            worldScaleX: local.scaleX,
            worldScaleY: local.scaleY,
          };
        }
        const parent = cachedNodeById(node.parentId);
        if (!parent) {
          return {
            ...local,
            worldX: local.x,
            worldY: local.y,
            worldRotation: local.rotation,
            worldScaleX: local.scaleX,
            worldScaleY: local.scaleY,
          };
        }
        const p = restWorldPose(parent, seen);
        const anchor = boneParentAnchor(node, p);
        const rad = (p.worldRotation * Math.PI) / 180;
        const px = local.x * p.worldScaleX;
        const py = local.y * p.worldScaleY;
        const rotatedX = px * Math.cos(rad) - py * Math.sin(rad);
        const rotatedY = px * Math.sin(rad) + py * Math.cos(rad);
        return {
          ...local,
          worldX: anchor.x + rotatedX,
          worldY: anchor.y + rotatedY,
          worldRotation: p.worldRotation + local.rotation,
          worldScaleX: p.worldScaleX * local.scaleX,
          worldScaleY: p.worldScaleY * local.scaleY,
        };
      }

      function endPoint(pose) {
        const rad = (pose.worldRotation * Math.PI) / 180;
        return {
          x: pose.worldX + Math.cos(rad) * pose.length * pose.worldScaleX,
          y: pose.worldY + Math.sin(rad) * pose.length * pose.worldScaleY,
        };
      }

      function resizeCanvas() {
        const rect = el.stage.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        el.stage.width = Math.max(1, Math.floor(rect.width * dpr));
        el.stage.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawStage();
      }

      function drawStage() {
        resetRuntimeCaches();
        const rect = el.stage.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.save();
        applyStageViewTransform();
        drawAxes(rect);
        drawWorldOriginMarker();
        const nodes = sortedNodes();
        drawPreviousKeyGhost(nodes);
        if (state.renderMode === "texture") {
          drawWarriorTextures();
          if (state.showSkeletonOverlay || (isBindingMode() && state.bindingBoneTool === "from-node")) {
            nodes.forEach((node) => drawParentLink(node));
            nodes.forEach((node) => drawBone(node, node.id === state.selectedNodeId));
          }
          drawSelectedPieceBinding(nodes);
          drawTextureHandles(nodes);
        } else {
          nodes.forEach((node) => drawParentLink(node));
          nodes.forEach((node) => drawBone(node, node.id === state.selectedNodeId));
          drawSelectedPieceBinding(nodes);
        }
        drawBindingToolPreview();
        ctx.restore();
      }

      function drawWorldOriginMarker() {
        const markerRadius = screenLengthToWorld(8);
        const markerHalf = screenLengthToWorld(18);
        ctx.save();
        ctx.strokeStyle = "#7ee787";
        ctx.fillStyle = "#7ee787";
        ctx.lineWidth = screenLengthToWorld(2);
        ctx.beginPath();
        ctx.moveTo(-markerHalf, 0);
        ctx.lineTo(markerHalf, 0);
        ctx.moveTo(0, -markerHalf);
        ctx.lineTo(0, markerHalf);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, markerRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#dff7e7";
        ctx.font = `${screenLengthToWorld(13)}px sans-serif`;
        ctx.fillText("Origin (0 px, 0 px)", screenLengthToWorld(14), -screenLengthToWorld(10));
        ctx.restore();
      }

      function drawPreviousKeyGhost(nodes) {
        if (isBindingMode()) return;
        const frame = previousKeyFrameForSelected();
        if (frame === null) return;
        const currentFrame = state.currentFrame;
        const previousAlpha = drawAlphaMultiplier;
        const previousIgnore = ignorePoseOverrides;
        state.currentFrame = frame;
        drawAlphaMultiplier = 0.28;
        ignorePoseOverrides = true;
        ctx.save();
        if (state.renderMode === "texture") {
          drawWarriorTextures();
          nodes.forEach((node) => drawParentLink(node));
          nodes.forEach((node) => drawBone(node, false));
        } else {
          nodes.forEach((node) => drawParentLink(node));
          nodes.forEach((node) => drawBone(node, false));
        }
        ctx.restore();
        ignorePoseOverrides = previousIgnore;
        drawAlphaMultiplier = previousAlpha;
        state.currentFrame = currentFrame;
      }

      function previousKeyFrameForSelected() {
        const node = selectedNode();
        if (!node) return null;
        const currentFrame = Number(state.currentFrame);
        const keys = [...(state.timelines[node.id] || [])].sort((a, b) => a.frame - b.frame);
        const previous = [...keys].reverse().find((item) => item.frame < currentFrame - 0.001);
        return previous?.frame ?? null;
      }

      function drawAxes(rect) {
        const topLeft = worldFromScreen({ x: 0, y: 0 });
        const bottomRight = worldFromScreen({ x: rect.width, y: rect.height });
        ctx.save();
        ctx.strokeStyle = "#ffffff10";
        ctx.lineWidth = 1 / Math.max(0.01, state.stageView?.zoom || 1);
        ctx.beginPath();
        ctx.moveTo(topLeft.x, 0);
        ctx.lineTo(bottomRight.x, 0);
        ctx.moveTo(0, topLeft.y);
        ctx.lineTo(0, bottomRight.y);
        ctx.stroke();
        ctx.restore();
      }

      function drawBone(node, active) {
        if (!isCanvasVisibleNode(node)) return;
        const pose = worldPose(node);
        const end = endPoint(pose);
        const bowTag = bowDebugLabel(node);
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = node.color;
        if (node.role?.startsWith("bow-string")) ctx.setLineDash([8, 6]);
        ctx.lineWidth = active ? 9 : 6;
        setDrawAlpha(active ? 1 : 0.78);
        ctx.beginPath();
        ctx.moveTo(pose.worldX, pose.worldY);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        setDrawAlpha(1);
        ctx.fillStyle = active ? "#ffffff" : node.color;
        ctx.strokeStyle = active ? varColor("--accent-2") : "#00000080";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pose.worldX, pose.worldY, active ? 8 : 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = active ? varColor("--accent-2") : "#ffffff";
        ctx.beginPath();
        ctx.arc(end.x, end.y, active ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#eef2f5";
        ctx.font = "12px sans-serif";
        ctx.fillText(bowTag ? `${node.name} [${bowTag}]` : node.name, pose.worldX + 10, pose.worldY - 8);
        ctx.restore();
      }

      function bowDebugLabel(node) {
        if (!node?.role) return "";
        if (node.role === "bow-center") return "center";
        if (node.role === "bow-upper") return "body-upper";
        if (node.role === "bow-lower") return "body-lower";
        if (node.role === "bow-string-upper") return "string-upper";
        if (node.role === "bow-string-lower") return "string-lower";
        if (node.role === "bow-string-control") return "string-control";
        return "";
      }

      function drawWarriorTextures() {
        const texturedNodes = state.nodes.filter((node) => node.attachment && isNodeVisibleAtFrame(node));
        if (texturedNodes.length === 0) return;
        texturedNodes
          .slice()
          .sort((a, b) => {
            const layerDiff = (a.attachment.layer || 0) - (b.attachment.layer || 0);
            if (layerDiff) return layerDiff;
            return effectiveAttachmentAlpha(a) - effectiveAttachmentAlpha(b);
          })
          .forEach((node) => drawAttachment(node));
      }

      function drawAttachment(node) {
        const attachment = node.attachment;
        const alpha = effectiveAttachmentAlpha(node);
        if (alpha <= 0.001) return;
        const freezeToBindPose = isBindingMode() && state.bindingDragMode === "node";
        if (node.role === "bow-string" && attachment.segments && attachment.chainTo) {
          drawBowStringAttachment(node, attachment, alpha, freezeToBindPose);
          return;
        }
        const image = warriorImages[getAttachmentImageForFrame(node)];
        if (!image?.complete) return;
        const pose = freezeToBindPose ? restWorldPose(node) : worldPose(node);
        if (attachment.fullSkin) {
          if (isBindingMode() && attachment.restPart) {
            if (freezeToBindPose) {
              drawRestPartImage(image, resolveRestPartTransform(attachment.restPart, false), alpha);
            } else {
              drawFullSkinAttachment(attachment, image, alpha, true);
            }
            return;
          }
          drawFullSkinAttachment(attachment, image, alpha, !freezeToBindPose);
          return;
        }
        if (attachment.segments && attachment.chainTo) {
          drawSegmentedAttachment(node, attachment, image, alpha, !freezeToBindPose);
          return;
        }
        if (attachment.image === "head") {
          drawHeadAttachment(node, attachment, image, alpha);
          return;
        }
        let start = { x: pose.worldX, y: pose.worldY };
        let end = endPoint(pose);
        if (attachment.chainTo) {
          const chainNode = state.nodes.find((item) => item.id === attachment.chainTo);
          if (!chainNode) return;
          end = endPoint(freezeToBindPose ? restWorldPose(chainNode) : worldPose(chainNode));
        }
        if (attachment.reverse) {
          const nextStart = end;
          end = start;
          start = nextStart;
        }
        const length = Math.max(8, distance(start, end) * attachment.lengthScale);
        if (attachment.image === "body" && attachment.hemEnabled) {
          drawBodyWithSpringHem(image, start, end, attachment, length, node.id);
          return;
        }
        drawImageAlong(
          image,
          start,
          end,
          attachment.width,
          length,
          alpha,
          attachment.anchorX,
          attachment.rotationOffset,
          attachment.offsetX,
          attachment.offsetY,
        );
      }

      function drawBodyWithSpringHem(image, start, end, attachment, length, nodeId) {
        const cutRatio = attachment.hemY;
        const sourceCut = Math.round(image.height * cutRatio);
        const seamOverlap = Math.min(4, Math.max(1, attachment.width * 0.04));
        const sourceOverlap = Math.min(6, Math.max(1, Math.round(image.height * 0.02)));
        const topLength = Math.max(1, length * cutRatio + seamOverlap);
        drawImageSliceAlong(
          image,
          start,
          end,
          attachment.width,
          topLength,
          attachment.alpha,
          attachment.anchorX,
          0,
          Math.min(image.height, sourceCut + sourceOverlap),
          attachment.rotationOffset,
          attachment.offsetX,
          attachment.offsetY,
        );
        const hemSourceStart = Math.max(0, sourceCut - sourceOverlap);
        const hemAnchorY = Math.max(0, cutRatio - seamOverlap / length);
        drawSpringCloth(nodeId, image, start, end, attachment, {
            sourceStart: hemSourceStart,
            sourceSize: Math.max(1, image.height - hemSourceStart),
            anchorX: attachment.hemX,
            anchorY: hemAnchorY,
            length: attachment.hemLength,
            angle: attachment.hemAngle,
            width: attachment.width,
            alpha: attachment.alpha,
            drawnLength: length,
          });
      }

      function drawSegmentedAttachment(node, attachment, image, alpha = attachment.alpha, useCurrentPose = true) {
        const chainNode = state.nodes.find((item) => item.id === attachment.chainTo);
        if (!chainNode) return;
        const lowerAttachment = { ...attachment, ...(attachment.lower || {}) };
        const upperPose = useCurrentPose ? worldPose(node) : restWorldPose(node);
        const lowerPose = useCurrentPose ? worldPose(chainNode) : restWorldPose(chainNode);
        const shoulder = { x: upperPose.worldX, y: upperPose.worldY };
        const elbow = { x: lowerPose.worldX, y: lowerPose.worldY };
        const hand = endPoint(lowerPose);
        const upperRestPose = restWorldPose(node);
        const lowerRestPose = restWorldPose(chainNode);
        const restShoulder = { x: upperRestPose.worldX, y: upperRestPose.worldY };
        const restElbow = { x: lowerRestPose.worldX, y: lowerRestPose.worldY };
        const restHand = endPoint(lowerRestPose);
        drawSkinnedAttachment(image, [
          {
            sourceY: 0,
            sourceHeight: image.height / 2,
            width: attachment.width,
            anchorX: attachment.anchorX,
            rotationOffset: attachment.rotationOffset,
            offsetX: attachment.offsetX,
            offsetY: attachment.offsetY,
            restStart: restShoulder,
            restEnd: restElbow,
            start: shoulder,
            end: elbow,
          },
          {
            sourceY: image.height / 2,
            sourceHeight: image.height / 2,
            width: lowerAttachment.width,
            anchorX: lowerAttachment.anchorX,
            rotationOffset: lowerAttachment.rotationOffset,
            offsetX: lowerAttachment.offsetX,
            offsetY: lowerAttachment.offsetY,
            restStart: restElbow,
            restEnd: restHand,
            start: elbow,
            end: hand,
          },
        ], alpha);
      }

      function drawBowStringAttachment(node, attachment, alpha = attachment.alpha, freezeToBindPose = false) {
        const chainNode = state.nodes.find((item) => item.id === attachment.chainTo);
        if (!chainNode) return;
        const lowerAttachment = { ...attachment, ...(attachment.lower || {}) };
        const upperPose = freezeToBindPose ? restWorldPose(node) : worldPose(node);
        const lowerPose = freezeToBindPose ? restWorldPose(chainNode) : worldPose(chainNode);
        const start = { x: upperPose.worldX, y: upperPose.worldY };
        const middle = { x: lowerPose.worldX, y: lowerPose.worldY };
        const end = endPoint(lowerPose);
        const color = attachment.lineColor || node.color || "#d8d0bf";
        drawBowStringSegment(start, middle, attachment.width, alpha, color);
        drawBowStringSegment(middle, end, lowerAttachment.width || attachment.width, alpha, color);
      }

      function drawBowStringSegment(start, end, width, alpha, color) {
        const stringWidth = Math.max(1.5, Number(width) || 2);
        ctx.save();
        setDrawAlpha(alpha);
        ctx.strokeStyle = color;
        ctx.lineWidth = stringWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff66";
        ctx.lineWidth = Math.max(0.5, stringWidth * 0.28);
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.restore();
      }

      function drawSkinnedAttachment(image, segments, alpha) {
        const cols = 6;
        const rows = 13;
        const source = [];
        const dest = [];
        for (let row = 0; row < rows; row += 1) {
          const v = row / (rows - 1);
          const sourceRow = [];
          const destRow = [];
          const sourceY = image.height * v;
          const segment = sourceY < image.height / 2 ? segments[0] : segments[1];
          for (let col = 0; col < cols; col += 1) {
            const u = col / (cols - 1);
            const sourcePoint = {
              x: image.width * u,
              y: sourceY,
            };
            const restPoint = imagePointToSegmentRest(sourcePoint, image, segment, u);
            sourceRow.push(sourcePoint);
            destRow.push(deformByAttachmentSegments(restPoint, segments));
          }
          source.push(sourceRow);
          dest.push(destRow);
        }
        drawTexturedMesh(image, source, dest, alpha);
      }

      function rigidPointToWorld(pose, point) {
        const angle = (pose.rotation || 0) * Math.PI / 180;
        return { x: pose.x + point.x * Math.cos(angle) - point.y * Math.sin(angle), y: pose.y + point.x * Math.sin(angle) + point.y * Math.cos(angle) };
      }

      function rigidPointToLocal(pose, point) {
        const angle = -(pose.rotation || 0) * Math.PI / 180;
        const x = point.x - pose.x, y = point.y - pose.y;
        return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
      }

      function rigidParentPose(type, id, useCurrentPose = false, seen = new Set()) {
        const parent = state.nodes.find((node) => node.id === id);
        if (!parent || seen.has(id)) return null;
        if (type === "bone") {
          const pose = useCurrentPose ? worldPose(parent) : restWorldPose(parent);
          return { x: pose.worldX, y: pose.worldY, rotation: pose.worldRotation };
        }
        if (type !== "piece" || !parent.attachment?.fullSkin || !parent.attachment.restPart) return null;
        const next = new Set(seen); next.add(id);
        const rest = resolveRestPartTransform(parent.attachment.restPart, false, next);
        if (!useCurrentPose) return rest;
        const ownParent = parent.attachment.restPart.rigidParentId;
        const typeOfParent = parent.attachment.restPart.rigidParentType;
        const base = ownParent && rigidParentPose(typeOfParent, ownParent, false, next);
        const currentBase = ownParent && rigidParentPose(typeOfParent, ownParent, true, next);
        let current = resolveRestPartTransform(parent.attachment.restPart, true, next);
        const bone = state.nodes.find((node) => (parent.attachment.skinBoneIds || []).includes(node.id));
        if (!bone) return current;
        const from = restWorldPose(bone), to = worldPose(bone);
        const undoParent = currentBase && base && boneFollowsRigidParent(bone, parent.attachment.restPart);
        const localCurrent = undoParent ? rigidPointToWorld(base, rigidPointToLocal(currentBase, { x: to.worldX, y: to.worldY })) : { x: to.worldX, y: to.worldY };
        const relativeRotation = to.worldRotation - (undoParent ? currentBase.rotation - base.rotation : 0);
        const fromFrame = { x: from.worldX, y: from.worldY, rotation: from.worldRotation };
        const toFrame = { x: localCurrent.x, y: localCurrent.y, rotation: relativeRotation };
        let point = rigidPointToWorld(toFrame, rigidPointToLocal(fromFrame, rest));
        let rotation = rest.rotation + relativeRotation - from.worldRotation;
        if (currentBase && base) {
          point = rigidPointToWorld(currentBase, rigidPointToLocal(base, point));
          rotation += currentBase.rotation - base.rotation;
        }
        return { ...current, ...point, rotation };
      }

      function wouldCreatePieceParentCycle(piece, type, id) {
        if (type !== "piece" || !piece) return false;
        const seen = new Set([piece.id]);
        let next = id;
        while (next) {
          if (seen.has(next)) return true;
          seen.add(next);
          const item = state.nodes.find((node) => node.id === next);
          const part = item?.attachment?.restPart;
          next = part?.rigidParentType === "piece" ? part.rigidParentId : null;
        }
        return false;
      }

      function setPieceRigidParent(piece, type, id) {
        if (!piece?.attachment?.fullSkin || !piece.attachment.restPart) return false;
        const part = piece.attachment.restPart;
        const world = resolveRestPartTransform(part, false);
        if (id && (wouldCreatePieceParentCycle(piece, type, id) || !rigidParentPose(type, id))) return false;
        const parent = id ? rigidParentPose(type, id) : null;
        const local = parent ? rigidPointToLocal(parent, world) : world;
        piece.attachment.restPart = { ...part, parentBoneId: null, rigidParentType: parent ? type : null, rigidParentId: parent ? id : null, x: local.x, y: local.y, rotation: world.rotation - (parent?.rotation || 0) };
        return true;
      }

      function migrateLegacyPieceParents() {
        state.nodes.forEach((piece) => {
          const part = piece.attachment?.restPart;
          const parent = state.nodes.find((node) => node.id === piece.parentId);
          if (
            piece.role !== "piece" ||
            !piece.attachment?.fullSkin ||
            !part ||
            part.rigidParentId ||
            part.parentBoneId ||
            parent?.role !== "piece" ||
            !parent.attachment?.fullSkin ||
            !parent.attachment.restPart
          ) return;
          if (setPieceRigidParent(piece, "piece", parent.id)) piece.parentId = null;
        });
      }

      function resolveRestPartTransform(restPart, useCurrentPose = false, seen = new Set()) {
        if (!restPart) return null;
        if (restPart.rigidParentId) {
          const parent = rigidParentPose(restPart.rigidParentType, restPart.rigidParentId, useCurrentPose, seen);
          if (!parent) return { ...restPart };
          const world = rigidPointToWorld(parent, { x: restPart.x || 0, y: restPart.y || 0 });
          return { ...restPart, ...world, rotation: (restPart.rotation || 0) + parent.rotation };
        }
        const parentBoneId = restPart.parentBoneId ? String(restPart.parentBoneId) : null;
        if (!parentBoneId) return { ...restPart };
        const parentNode = state.nodes.find((node) => node.id === parentBoneId);
        if (!parentNode) return { ...restPart };
        const parentPose = useCurrentPose ? worldPose(parentNode) : restWorldPose(parentNode);
        const worldPoint = worldFromLocalByParentPose(parentPose, {
          x: restPart.x || 0,
          y: restPart.y || 0,
        });
        return {
          ...restPart,
          x: worldPoint.x,
          y: worldPoint.y,
          rotation: (restPart.rotation || 0) + parentPose.worldRotation,
        };
      }

      function setResolvedRestPartTransform(restPart, patch, useCurrentPose = false) {
        if (!restPart) return null;
        if (restPart.rigidParentId) {
          const parent = rigidParentPose(restPart.rigidParentType, restPart.rigidParentId, useCurrentPose);
          if (!parent) return { ...restPart };
          const world = resolveRestPartTransform(restPart, useCurrentPose);
          const local = rigidPointToLocal(parent, { x: patch.x ?? world.x, y: patch.y ?? world.y });
          return { ...restPart, ...local, rotation: (patch.rotation ?? world.rotation) - parent.rotation, ...(patch.scale !== undefined ? { scale: patch.scale } : {}) };
        }
        const parentBoneId = restPart.parentBoneId ? String(restPart.parentBoneId) : null;
        if (!parentBoneId) {
          return {
            ...restPart,
            ...(patch.x !== undefined ? { x: patch.x } : {}),
            ...(patch.y !== undefined ? { y: patch.y } : {}),
            ...(patch.scale !== undefined ? { scale: patch.scale } : {}),
            ...(patch.rotation !== undefined ? { rotation: patch.rotation } : {}),
          };
        }
        const parentNode = state.nodes.find((node) => node.id === parentBoneId);
        if (!parentNode) return { ...restPart };
        const parentPose = useCurrentPose ? worldPose(parentNode) : restWorldPose(parentNode);
        const resolved = resolveRestPartTransform(restPart, useCurrentPose);
        const nextWorld = {
          x: patch.x !== undefined ? patch.x : resolved.x,
          y: patch.y !== undefined ? patch.y : resolved.y,
          rotation: patch.rotation !== undefined ? patch.rotation : resolved.rotation,
        };
        const localPoint = localFromWorldByParentPose(parentPose, nextWorld);
        return {
          ...restPart,
          ...(patch.scale !== undefined ? { scale: patch.scale } : {}),
          x: localPoint.x,
          y: localPoint.y,
          rotation: nextWorld.rotation - parentPose.worldRotation,
        };
      }

      function boneFollowsRigidParent(bone, part, seen = new Set()) {
        if (!part?.rigidParentId || seen.has(part.rigidParentId)) return false;
        seen.add(part.rigidParentId);
        const parent = state.nodes.find((node) => node.id === part.rigidParentId);
        if (!parent) return false;
        let current = bone;
        const ancestors = new Set();
        while (current && !ancestors.has(current.id)) {
          ancestors.add(current.id);
          if (part.rigidParentType === "bone" && current.id === parent.id) return true;
          if (part.rigidParentType === "piece" && (parent.attachment?.skinBoneIds || []).includes(current.id)) return true;
          current = state.nodes.find((node) => node.id === current.parentId);
        }
        return part.rigidParentType === "piece" && boneFollowsRigidParent(bone, parent.attachment?.restPart, seen);
      }

      function drawFullSkinAttachment(attachment, image, alpha = attachment.alpha, useCurrentPose = true) {
        const restPart = resolveRestPartTransform(attachment.restPart, false);
        const parentRest = attachment.restPart?.rigidParentId ? rigidParentPose(attachment.restPart.rigidParentType, attachment.restPart.rigidParentId, false) : null;
        const parentCurrent = useCurrentPose && parentRest ? rigidParentPose(attachment.restPart.rigidParentType, attachment.restPart.rigidParentId, true) : parentRest;
        const parentDelta = (point) => parentCurrent && parentRest ? rigidPointToWorld(parentCurrent, rigidPointToLocal(parentRest, point)) : point;
        const segments = (attachment.skinBoneIds || [])
          .map((nodeId) => state.nodes.find((item) => item.id === nodeId))
          .filter(Boolean)
          .map((boneNode) => {
            const pose = useCurrentPose ? worldPose(boneNode) : restWorldPose(boneNode);
            const rest = restWorldPose(boneNode);
            const undoParent = useCurrentPose && parentRest && parentCurrent && boneFollowsRigidParent(boneNode, attachment.restPart);
            const toParentRest = (point) => undoParent ? rigidPointToWorld(parentRest, rigidPointToLocal(parentCurrent, point)) : point;
            return {
              restStart: { x: rest.worldX, y: rest.worldY },
              restEnd: endPoint(rest),
              start: toParentRest({ x: pose.worldX, y: pose.worldY }),
              end: toParentRest(endPoint(pose)),
            };
          });
        if (!restPart) return;
        if (segments.length === 0) {
          drawRestPartImage(image, resolveRestPartTransform(attachment.restPart, useCurrentPose), alpha);
          return;
        }

        const cols = Math.max(3, Math.round(Number(attachment.meshCols) || (restPart.partId === "torso" ? 5 : 4)));
        const rows = Math.max(6, Math.round(Number(attachment.meshRows) || segments.length * 5));
        const bounds = imageMeshBounds(image);
        const silhouetteRows = imageMeshRowBounds(image, bounds, rows);
        const source = [];
        const dest = [];
        for (let row = 0; row <= rows; row += 1) {
          const silhouette = silhouetteRows[row] || { y: bounds.top + ((bounds.bottom - bounds.top) * row) / rows, left: bounds.left, right: bounds.right };
          const sourceRow = [];
          const destRow = [];
          for (let col = 0; col <= cols; col += 1) {
            const u = col / cols;
            const sourcePoint = {
              x: silhouette.left + (silhouette.right - silhouette.left) * u,
              y: silhouette.y,
            };
            sourceRow.push(sourcePoint);
            destRow.push(
              parentDelta(deformByAttachmentSegments(
                imagePointToFullSkinRest(sourcePoint, image, restPart),
                segments,
              )),
            );
          }
          source.push(sourceRow);
          dest.push(destRow);
        }
        drawTexturedMesh(image, source, dest, alpha);
      }

      function drawRestPartImage(image, restPart, alpha = 1) {
        const width = image.width * restPart.scale;
        const height = image.height * restPart.scale;
        ctx.save();
        setDrawAlpha(alpha);
        ctx.translate(restPart.x || 0, restPart.y || 0);
        ctx.rotate(((restPart.rotation || 0) * Math.PI) / 180);
        ctx.drawImage(
          image,
          -width * (restPart.anchorX ?? 0.5),
          -height * (restPart.anchorY ?? 0.5),
          width,
          height,
        );
        ctx.restore();
      }

      function imagePointToFullSkinRest(sourcePoint, image, restPart) {
        const width = image.width * restPart.scale;
        const height = image.height * restPart.scale;
        const localX = (sourcePoint.x / image.width) * width - width * restPart.anchorX;
        const localY = (sourcePoint.y / image.height) * height - height * restPart.anchorY;
        const angle = (restPart.rotation * Math.PI) / 180;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return {
          x: restPart.x + localX * cos - localY * sin,
          y: restPart.y + localX * sin + localY * cos,
        };
      }

      function imagePointToSegmentRest(sourcePoint, image, segment, u) {
        const relY = (sourcePoint.y - segment.sourceY) / Math.max(1, segment.sourceHeight);
        const restLength = distance(segment.restStart, segment.restEnd);
        const angle =
          Math.atan2(segment.restEnd.y - segment.restStart.y, segment.restEnd.x - segment.restStart.x) -
          Math.PI / 2 +
          (segment.rotationOffset * Math.PI) / 180;
        const x = -segment.width * segment.anchorX + segment.offsetX + segment.width * u;
        const y = segment.offsetY + restLength * relY;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return {
          x: segment.restStart.x + x * cos - y * sin,
          y: segment.restStart.y + x * sin + y * cos,
        };
      }

      function deformByAttachmentSegments(point, segments) {
        let totalWeight = 0;
        const blended = { x: 0, y: 0 };
        for (const segment of segments) {
          const projection = projectPointOnSegment(point, segment.restStart, segment.restEnd);
          const weight = attachmentSegmentWeight(distance(point, projection.point), segment);
          const mapped = mapPointByAttachmentSegment(point, segment);
          blended.x += mapped.x * weight;
          blended.y += mapped.y * weight;
          totalWeight += weight;
        }
        if (totalWeight <= 0) return point;
        return {
          x: blended.x / totalWeight,
          y: blended.y / totalWeight,
        };
      }

      function mapPointByAttachmentSegment(point, segment) {
        const restLength = Math.max(1, distance(segment.restStart, segment.restEnd));
        const currentLength = Math.max(1, distance(segment.start, segment.end));
        const restDir = normalizeVector({
          x: segment.restEnd.x - segment.restStart.x,
          y: segment.restEnd.y - segment.restStart.y,
        });
        const currentDir = normalizeVector({
          x: segment.end.x - segment.start.x,
          y: segment.end.y - segment.start.y,
        });
        const restNormal = { x: -restDir.y, y: restDir.x };
        const currentNormal = { x: -currentDir.y, y: currentDir.x };
        const local = {
          x: point.x - segment.restStart.x,
          y: point.y - segment.restStart.y,
        };
        const scale = currentLength / restLength;
        const softenedScale = 1 + (scale - 1) * 0.72;
        const axial = dotVector(local, restDir) * softenedScale;
        const lateral = dotVector(local, restNormal);
        return {
          x: segment.start.x + currentDir.x * axial + currentNormal.x * lateral,
          y: segment.start.y + currentDir.y * axial + currentNormal.y * lateral,
        };
      }

      function attachmentSegmentWeight(distanceToSegment, segment) {
        const length = distance(segment.restStart, segment.restEnd);
        const reach = Math.max(16, length * 0.34);
        const normalizedDistance = distanceToSegment / reach;
        const base = 1 / ((normalizedDistance + 0.18) * (normalizedDistance + 0.18));
        return base * Math.sqrt(base);
      }

      function projectPointOnSegment(point, a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lengthSquared = dx * dx + dy * dy;
        if (lengthSquared === 0) return { point: { ...a }, t: 0 };
        const t = Math.max(
          0,
          Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared),
        );
        return {
          point: { x: a.x + dx * t, y: a.y + dy * t },
          t,
        };
      }

      function normalizeVector(vector) {
        const length = Math.hypot(vector.x, vector.y) || 1;
        return { x: vector.x / length, y: vector.y / length };
      }

      function dotVector(a, b) {
        return a.x * b.x + a.y * b.y;
      }

      function drawHeadAttachment(node, attachment, image, alpha = attachment.alpha) {
        const pose = worldPose(node);
        const center = {
          x: pose.worldX + attachment.offsetX,
          y: pose.worldY + attachment.offsetY,
        };
        const width = attachment.width;
        const height = width * 0.96;
        const baseX = -width * 0.5;
        const baseY = -width * 0.55;
        const headAngle = ((pose.worldRotation + 90 + attachment.rotationOffset) * Math.PI) / 180;
        const scarfSourceEnd = Math.min(image.width, Math.round(image.width * attachment.scarfSplit));
        const headSourceX = Math.max(0, Math.round(image.width * Math.max(0, attachment.scarfSplit - 0.18)));
        const headDestX = baseX + (headSourceX / image.width) * width;
        const headDestWidth = width * ((image.width - headSourceX) / image.width);
        if (attachment.scarfEnabled) {
          drawSpringScarf(node, attachment, image, center, headAngle, {
            baseX,
            baseY,
            width,
            height,
            imageWidth: image.width,
            imageHeight: image.height,
            sourceEnd: scarfSourceEnd,
            rootX: attachment.scarfRootX,
            rootY: attachment.scarfRootY,
            length: attachment.scarfLength,
            angle: attachment.scarfAngle,
            stiffness: attachment.scarfStiffness,
            damping: attachment.scarfDamping,
            gravity: attachment.scarfGravity,
            wave: attachment.scarfWave,
          });
        }
        ctx.save();
        setDrawAlpha(alpha);
        ctx.translate(center.x, center.y);
        ctx.rotate(headAngle);
        if (attachment.scarfEnabled) {
          ctx.drawImage(
            image,
            headSourceX,
            0,
            image.width - headSourceX,
            image.height,
            headDestX,
            baseY,
            headDestWidth,
            height,
          );
        } else {
          ctx.drawImage(image, baseX, baseY, width, height);
        }
        ctx.restore();
      }

      function drawSpringScarf(node, attachment, image, center, angle, layout, alpha = attachment.alpha) {
        const mesh = buildScarfMesh(center, angle, layout);
        const points = solveGravityMesh(`scarf:${node.id}`, mesh.dest, {
          stiffness: layout.stiffness,
          damping: layout.damping,
          gravity: layout.gravity,
        });
        drawTexturedMesh(image, mesh.source, points, alpha);
      }

      function solveSpringScarf(nodeId, center, angle, layout) {
        const rest = scarfRestPoints(center, angle, layout);
        return solveSpringPoints(`scarf:${nodeId}`, rest, layout);
      }

      function solveSpringPoints(key, rest, layout) {
        let sim = dynamicScarves.get(key);
        const now = performance.now();
        const shouldReset =
          !state.playing ||
          !sim ||
          Math.abs((sim.frame ?? state.currentFrame) - state.currentFrame) > 4 ||
          now - (sim.time || now) > 250;
        if (shouldReset) {
          sim = {
            points: rest.map((point) => ({ ...point })),
            previous: rest.map((point) => ({ ...point })),
            frame: state.currentFrame,
            time: now,
          };
          dynamicScarves.set(key, sim);
          return sim.points;
        }

        const dt = Math.min(1 / 24, Math.max(1 / 120, (now - sim.time) / 1000));
        sim.time = now;
        sim.frame = state.currentFrame;
        sim.points[0] = { ...rest[0] };
        sim.previous[0] = { ...rest[0] };
        for (let index = 1; index < sim.points.length; index += 1) {
          const point = sim.points[index];
          const previous = sim.previous[index];
          const old = { ...point };
          point.x +=
            (point.x - previous.x) * layout.damping +
            (rest[index].x - point.x) * layout.stiffness;
          point.y +=
            (point.y - previous.y) * layout.damping +
            (rest[index].y - point.y) * layout.stiffness +
            layout.gravity * dt * dt;
          sim.previous[index] = old;
        }
        const segmentLengths = rest.slice(1).map((point, index) => distance(rest[index], point));
        for (let pass = 0; pass < 4; pass += 1) {
          sim.points[0] = { ...rest[0] };
          for (let index = 1; index < sim.points.length; index += 1) {
            const prev = sim.points[index - 1];
            const point = sim.points[index];
            const dx = point.x - prev.x;
            const dy = point.y - prev.y;
            const currentLength = Math.hypot(dx, dy) || 1;
            const correction = (currentLength - segmentLengths[index - 1]) / currentLength;
            point.x -= dx * correction;
            point.y -= dy * correction;
          }
        }
        return sim.points;
      }

      function scarfRestPoints(center, angle, layout) {
        const scale = (layout.width / 67) * layout.wave;
        const rootX = layout.baseX + layout.rootX * layout.width;
        const rootY = layout.baseY + layout.rootY * layout.height;
        const clothAngle = (layout.angle * Math.PI) / 180;
        const clothLength = layout.length * layout.width;
        const tipX = rootX + Math.cos(clothAngle) * clothLength;
        const tipY = rootY + Math.sin(clothAngle) * clothLength;
        const localPoints = [
          { x: rootX, y: rootY },
          { x: rootX * 0.65 + tipX * 0.35, y: rootY * 0.65 + tipY * 0.35 + layout.height * 0.04 },
          { x: rootX * 0.3 + tipX * 0.7, y: rootY * 0.3 + tipY * 0.7 + layout.height * 0.08 },
          { x: tipX, y: tipY },
        ];
        return localPoints.map((point, index) =>
          rotateLocalPoint(
            center,
            angle,
            point.x,
            point.y + (index > 0 ? Math.sin((state.currentFrame / state.fps) * Math.PI * 2 + index) * scale : 0),
          ),
        );
      }

      function drawSpringCloth(nodeId, image, start, end, attachment, options) {
        const drawAngle =
          Math.atan2(end.y - start.y, end.x - start.x) -
          Math.PI / 2 +
          (attachment.rotationOffset * Math.PI) / 180;
        const drawnLength = Math.max(8, distance(start, end) * attachment.lengthScale);
        const localToWorld = (point) => {
          const cos = Math.cos(drawAngle);
          const sin = Math.sin(drawAngle);
          const x = -attachment.width * attachment.anchorX + attachment.offsetX + point.x;
          const y = attachment.offsetY + point.y;
          return {
            x: start.x + x * cos - y * sin,
            y: start.y + x * sin + y * cos,
          };
        };
        const mesh = buildHemMesh(image, attachment, options, drawnLength, localToWorld);
        const points = solveGravityMesh(`hem:${nodeId}`, mesh.dest, {
          stiffness: attachment.scarfStiffness,
          damping: attachment.scarfDamping,
          gravity: attachment.scarfGravity,
        });
        drawTexturedMesh(image, mesh.source, points, options.alpha);
      }

      function buildHemMesh(image, attachment, options, drawnLength, localToWorld) {
        const cols = 5;
        const rows = 7;
        const source = [];
        const dest = [];
        const sourceBottom = options.sourceStart + options.sourceSize;
        const restHeight =
          drawnLength * (options.sourceSize / image.height) * Math.max(0.05, options.length);
        for (let row = 0; row < rows; row += 1) {
          const v = row / (rows - 1);
          const sourceRow = [];
          const destRow = [];
          for (let col = 0; col < cols; col += 1) {
            const u = col / (cols - 1);
            sourceRow.push({
              x: image.width * u,
              y: options.sourceStart + (sourceBottom - options.sourceStart) * v,
            });
            destRow.push(
              localToWorld({
                x: attachment.width * u,
                y: drawnLength * options.anchorY + restHeight * v,
              }),
            );
          }
          source.push(sourceRow);
          dest.push(destRow);
        }
        return { source, dest };
      }

      function buildScarfMesh(center, angle, layout) {
        const cols = 4;
        const rows = 7;
        const source = [];
        const dest = [];
        const rootX = layout.baseX + layout.rootX * layout.width;
        const rootY = layout.baseY + layout.rootY * layout.height;
        const clothAngle = (layout.angle * Math.PI) / 180;
        const dir = { x: Math.cos(clothAngle), y: Math.sin(clothAngle) };
        const normal = { x: -dir.y, y: dir.x };
        const clothLength = layout.length * layout.width;
        for (let row = 0; row < rows; row += 1) {
          const v = row / (rows - 1);
          const sourceRow = [];
          const destRow = [];
          const centerX = rootX + dir.x * clothLength * v;
          const centerY = rootY + dir.y * clothLength * v;
          for (let col = 0; col < cols; col += 1) {
            const u = col / (cols - 1);
            sourceRow.push({
              x: layout.sourceEnd * (1 - v),
              y: layout.imageHeight * u,
            });
            destRow.push(
              rotateLocalPoint(
                center,
                angle,
                centerX + normal.x * (u - 0.5) * layout.height,
                centerY + normal.y * (u - 0.5) * layout.height,
              ),
            );
          }
          source.push(sourceRow);
          dest.push(destRow);
        }
        return { source, dest };
      }

      function solveGravityMesh(key, rest, options) {
        let sim = dynamicScarves.get(key);
        const now = performance.now();
        const rows = rest.length;
        const cols = rest[0]?.length || 0;
        const flatRest = rest.flat();
        const shouldReset =
          !state.playing ||
          !sim ||
          sim.rows !== rows ||
          sim.cols !== cols ||
          now - (sim.time || now) > 250;
        if (shouldReset) {
          sim = {
            rows,
            cols,
            points: flatRest.map((point) => ({ ...point })),
            previous: flatRest.map((point) => ({ ...point })),
            time: now,
          };
          dynamicScarves.set(key, sim);
        }

        const dt = Math.min(1 / 24, Math.max(1 / 120, (now - sim.time) / 1000));
        sim.time = now;
        for (let index = 0; index < sim.points.length; index += 1) {
          const row = Math.floor(index / cols);
          if (row === 0) {
            sim.points[index] = { ...flatRest[index] };
            sim.previous[index] = { ...flatRest[index] };
            continue;
          }
          const point = sim.points[index];
          const previous = sim.previous[index];
          const old = { ...point };
          const rowFactor = row / Math.max(1, rows - 1);
          point.x +=
            (point.x - previous.x) * options.damping +
            (flatRest[index].x - point.x) * options.stiffness * 0.7;
          point.y +=
            (point.y - previous.y) * options.damping +
            (flatRest[index].y - point.y) * options.stiffness * 0.45 +
            options.gravity * (0.45 + rowFactor * 1.4) * dt * dt;
          sim.previous[index] = old;
        }

        const constrainPair = (aIndex, bIndex, axis) => {
          const a = sim.points[aIndex];
          const b = sim.points[bIndex];
          const ar = flatRest[aIndex];
          const br = flatRest[bIndex];
          const row = Math.min(Math.floor(aIndex / cols), Math.floor(bIndex / cols));
          const rowFactor = row / Math.max(1, rows - 1);
          const target =
            distance(ar, br) * (axis === "vertical" ? 1 + rowFactor * 0.22 : 1);
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const current = Math.hypot(dx, dy) || 1;
          const strength = axis === "horizontal" ? 0.92 : 0.32;
          const correction = ((current - target) / current) * strength;
          const aPinned = Math.floor(aIndex / cols) === 0;
          const bPinned = Math.floor(bIndex / cols) === 0;
          if (!aPinned && !bPinned) {
            a.x += dx * correction * 0.5;
            a.y += dy * correction * 0.5;
            b.x -= dx * correction * 0.5;
            b.y -= dy * correction * 0.5;
          } else if (aPinned && !bPinned) {
            b.x -= dx * correction;
            b.y -= dy * correction;
          } else if (!aPinned && bPinned) {
            a.x += dx * correction;
            a.y += dy * correction;
          }
        };

        for (let pass = 0; pass < 3; pass += 1) {
          for (let row = 0; row < rows; row += 1) {
            for (let col = 0; col < cols; col += 1) {
              const index = row * cols + col;
              if (row === 0) sim.points[index] = { ...flatRest[index] };
              if (col < cols - 1) constrainPair(index, index + 1, "horizontal");
              if (row < rows - 1) constrainPair(index, index + cols, "vertical");
            }
          }
        }

        const points = [];
        for (let row = 0; row < rows; row += 1) {
          points.push(sim.points.slice(row * cols, row * cols + cols));
        }
        return points;
      }

      function drawTexturedMesh(image, source, dest, alpha) {
        ctx.save();
        setDrawAlpha(alpha);
        for (let row = 0; row < source.length - 1; row += 1) {
          for (let col = 0; col < source[row].length - 1; col += 1) {
            drawImageTriangle(image, source[row][col], source[row + 1][col], source[row][col + 1], dest[row][col], dest[row + 1][col], dest[row][col + 1]);
            drawImageTriangle(image, source[row + 1][col], source[row + 1][col + 1], source[row][col + 1], dest[row + 1][col], dest[row + 1][col + 1], dest[row][col + 1]);
          }
        }
        ctx.restore();
      }

      function drawImageTriangle(image, s0, s1, s2, d0, d1, d2) {
        const denominator =
          s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
        if (Math.abs(denominator) < 0.001) return;
        const a =
          (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) /
          denominator;
        const b =
          (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) /
          denominator;
        const c =
          (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) /
          denominator;
        const d =
          (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) /
          denominator;
        const e =
          (d0.x * (s1.x * s2.y - s2.x * s1.y) +
            d1.x * (s2.x * s0.y - s0.x * s2.y) +
            d2.x * (s0.x * s1.y - s1.x * s0.y)) /
          denominator;
        const f =
          (d0.y * (s1.x * s2.y - s2.x * s1.y) +
            d1.y * (s2.x * s0.y - s0.x * s2.y) +
            d2.y * (s0.x * s1.y - s1.x * s0.y)) /
          denominator;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(d0.x, d0.y);
        ctx.lineTo(d1.x, d1.y);
        ctx.lineTo(d2.x, d2.y);
        ctx.closePath();
        ctx.clip();
        ctx.transform(a, b, c, d, e, f);
        ctx.drawImage(image, 0, 0);
        ctx.restore();
      }

      function rotateLocalPoint(center, angle, x, y) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return {
          x: center.x + x * cos - y * sin,
          y: center.y + x * sin + y * cos,
        };
      }

      function drawImageHorizontalSliceAlong(image, start, end, width, sourceX, sourceWidth, alpha) {
        const length = distance(start, end);
        const angle = Math.atan2(end.y - start.y, end.x - start.x);
        ctx.save();
        setDrawAlpha(alpha);
        ctx.translate(start.x, start.y);
        ctx.rotate(angle);
        ctx.drawImage(image, sourceX, 0, sourceWidth, image.height, 0, -width * 0.5, length, width);
        ctx.restore();
      }

      function drawImageAlong(
        image,
        start,
        end,
        width,
        length,
        alpha,
        anchorX,
        rotationOffset = 0,
        offsetX = 0,
        offsetY = 0,
      ) {
        drawImageSliceAlong(
          image,
          start,
          end,
          width,
          length,
          alpha,
          anchorX,
          0,
          image.height,
          rotationOffset,
          offsetX,
          offsetY,
        );
      }

      function drawImageSliceAlong(
        image,
        start,
        end,
        width,
        length,
        alpha,
        anchorX,
        sourceY,
        sourceHeight,
        rotationOffset = 0,
        offsetX = 0,
        offsetY = 0,
      ) {
        const angle = Math.atan2(end.y - start.y, end.x - start.x);
        const drawAngle = angle - Math.PI / 2 + (rotationOffset * Math.PI) / 180;
        ctx.save();
        setDrawAlpha(alpha);
        ctx.translate(start.x, start.y);
        ctx.rotate(drawAngle);
        ctx.drawImage(
          image,
          0,
          sourceY,
          image.width,
          sourceHeight,
          -width * anchorX + offsetX,
          offsetY,
          width,
          length,
        );
        ctx.restore();
      }

      function drawTextureHandles(nodes) {
        const selected = state.nodes.find((node) => node.id === state.selectedNodeId);
        if (!selected || !isNodeVisibleAtFrame(selected)) return;
        const pose = worldPose(selected);
        const end = endPoint(pose);
        ctx.save();
        ctx.fillStyle = varColor("--accent-2");
        ctx.strokeStyle = "#000000cc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pose.worldX, pose.worldY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(end.x, end.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      function drawSelectedPieceBinding(nodes) {
        if (!isBindingMode()) return;
        const piece = selectedPieceNode();
        if (!piece) return;
        const boundIds = new Set(boundBoneIdsForPiece(piece));
        ctx.save();
        ctx.shadowColor = "#f5c84baa";
        ctx.shadowBlur = 10;
        nodes.filter((node) => boundIds.has(node.id)).forEach((node) => drawBone(node, true));
        ctx.restore();
        drawPieceOutline(piece);
      }

      function drawPieceOutline(piece) {
        const corners = pieceCorners(piece);
        if (!corners?.length) return;
        ctx.save();
        ctx.strokeStyle = varColor("--accent-2");
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        corners.forEach((point, index) => {
          if (index === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.closePath();
        ctx.stroke();
        const handles = pieceHandlePoints(piece);
        ctx.setLineDash([]);
        ctx.fillStyle = "#101214";
        ctx.strokeStyle = varColor("--accent-2");
        handles.corners.forEach((point) => {
          ctx.beginPath();
          ctx.rect(point.x - 5, point.y - 5, 10, 10);
          ctx.fill();
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.arc(handles.rotate.x, handles.rotate.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(handles.topCenter.x, handles.topCenter.y);
        ctx.lineTo(handles.rotate.x, handles.rotate.y);
        ctx.stroke();
        ctx.restore();
      }

      function drawBindingToolPreview() {
        if (!isBindingMode() || !state.pendingFreeBoneStart) return;
        ctx.save();
        ctx.fillStyle = varColor("--accent-2");
        ctx.strokeStyle = "#000000cc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(state.pendingFreeBoneStart.x, state.pendingFreeBoneStart.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      function pieceCenter(piece) {
        const attachment = piece?.attachment;
        if (attachment?.fullSkin && attachment.restPart) {
          const restPart = resolveRestPartTransform(attachment.restPart, false);
          return { x: restPart?.x || 0, y: restPart?.y || 0 };
        }
        const corners = pieceCorners(piece) || [];
        if (!corners.length) return { x: 0, y: 0 };
        return {
          x: corners.reduce((sum, point) => sum + point.x, 0) / corners.length,
          y: corners.reduce((sum, point) => sum + point.y, 0) / corners.length,
        };
      }

      function pieceHandlePoints(piece) {
        const corners = pieceCorners(piece) || [];
        const topCenter =
          corners.length >= 2
            ? { x: (corners[0].x + corners[1].x) / 2, y: (corners[0].y + corners[1].y) / 2 }
            : pieceCenter(piece);
        const center = pieceCenter(piece);
        const dir = normalizeVector({ x: topCenter.x - center.x, y: topCenter.y - center.y });
        return {
          center,
          corners,
          topCenter,
          rotate: { x: topCenter.x + dir.x * 34, y: topCenter.y + dir.y * 34 },
        };
      }

      function pieceCorners(piece) {
        const attachment = piece?.attachment;
        const image = attachment ? warriorImages[getAttachmentImageForFrame(piece)] : null;
        if (!attachment || !image?.complete) return null;
        if (attachment.fullSkin && attachment.restPart) {
          const restPart = resolveRestPartTransform(attachment.restPart, false);
          const width = image.width * restPart.scale;
          const height = image.height * restPart.scale;
          const base = [
            { x: -width * restPart.anchorX, y: -height * restPart.anchorY },
            { x: width * (1 - restPart.anchorX), y: -height * restPart.anchorY },
            { x: width * (1 - restPart.anchorX), y: height * (1 - restPart.anchorY) },
            { x: -width * restPart.anchorX, y: height * (1 - restPart.anchorY) },
          ];
          const angle = ((restPart.rotation || 0) * Math.PI) / 180;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          return base.map((point) => ({
            x: (restPart.x || 0) + point.x * cos - point.y * sin,
            y: (restPart.y || 0) + point.x * sin + point.y * cos,
          }));
        }
        const pose = worldPose(piece);
        const start = { x: pose.worldX, y: pose.worldY };
        const end = attachment.chainTo
          ? endPoint(worldPose(state.nodes.find((node) => node.id === attachment.chainTo) || piece))
          : endPoint(pose);
        const length = Math.max(8, distance(start, end) * attachment.lengthScale);
        const width = attachment.width;
        const angle = Math.atan2(end.y - start.y, end.x - start.x) - Math.PI / 2 + ((attachment.rotationOffset || 0) * Math.PI) / 180;
        const base = [
          { x: -width * attachment.anchorX + attachment.offsetX, y: attachment.offsetY },
          { x: width * (1 - attachment.anchorX) + attachment.offsetX, y: attachment.offsetY },
          { x: width * (1 - attachment.anchorX) + attachment.offsetX, y: attachment.offsetY + length },
          { x: -width * attachment.anchorX + attachment.offsetX, y: attachment.offsetY + length },
        ];
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return base.map((point) => ({
          x: start.x + point.x * cos - point.y * sin,
          y: start.y + point.x * sin + point.y * cos,
        }));
      }

      function drawParentLink(node) {
        const effectiveParentId = effectiveParentIdForNode(node);
        if (!effectiveParentId) return;
        const parent = cachedNodeById(effectiveParentId);
        if (!parent || !isCanvasVisibleNode(node) || !isCanvasVisibleNode(parent)) return;
        const parentEnd = boneParentAnchor(node, worldPose(parent));
        const pose = worldPose(node);
        const linkPoint = isTempParentBoundArrowCarrier(node)
          ? arrowGripWorldPointForNode(node) || { x: pose.worldX, y: pose.worldY }
          : { x: pose.worldX, y: pose.worldY };
        const gap = Math.hypot(parentEnd.x - linkPoint.x, parentEnd.y - linkPoint.y);
        if (gap < 0.5) return;
        ctx.save();
        ctx.strokeStyle = "#ffffff55";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(parentEnd.x, parentEnd.y);
        ctx.lineTo(linkPoint.x, linkPoint.y);
        ctx.stroke();
        ctx.restore();
      }

      function varColor(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      }

      function setDrawAlpha(alpha) {
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha * drawAlphaMultiplier));
      }

      function getSpineUnitConfig(unitType) {
        return SPINE_UNIT_CONFIGS[unitType] || SPINE_UNIT_CONFIGS.swordsman;
      }

      function renderSpineUnitOptions() {
        if (!el.unitTypeSelect) return;
        el.unitTypeSelect.innerHTML = "";
        Object.entries(SPINE_UNIT_CONFIGS).forEach(([unitType, config]) => {
          const option = document.createElement("option");
          option.value = unitType;
          option.textContent = config.label;
          option.disabled = config.enabled === false;
          el.unitTypeSelect.appendChild(option);
        });
      }

      function syncSpineUnitSelectValue() {
        if (!el.unitTypeSelect) return;
        el.unitTypeSelect.value = state.currentUnitType;
      }

      function confirmSpineUnitSwitch(currentUnitType, nextUnitType) {
        if (currentUnitType === nextUnitType) return true;
        const currentConfig = getSpineUnitConfig(currentUnitType);
        const nextConfig = getSpineUnitConfig(nextUnitType);
        return window.confirm(
          `Switch from ${currentConfig.label} to ${nextConfig.label}? Unsaved in-memory changes will be replaced.`,
        );
      }

      function resetSpineUnitSelect() {
        if (!el.unitTypeSelect) return;
        el.unitTypeSelect.value = state.currentUnitType;
      }

      function isSlashFxUnit(unitType = state.currentUnitType) {
        return ["swordsman", "spearman", "musketeer", "cavalry"].includes(unitType);
      }

      function slashEffectContext() {
        if (state.currentUnitType === "spearman") {
          return {
            label: "戳刺特效",
            actionPrefix: "本动作",
          };
        }
        if (state.currentUnitType === "musketeer") {
          return {
            label: "开火特效",
            actionPrefix: "本动作",
          };
        }
        return {
          label: "刀光",
          actionPrefix: "本动作",
        };
      }

      function renderSlashFxContextLabels() {
        const fxContext = slashEffectContext();
        if (el.slashFxShowBtn) el.slashFxShowBtn.textContent = `${fxContext.label}出现`;
        if (el.slashFxHideBtn) el.slashFxHideBtn.textContent = `${fxContext.label}消失`;
        if (el.slashFxResetActionVisibilityBtn) el.slashFxResetActionVisibilityBtn.textContent = "重置本动作";
        const hiddenForAction = selectedSlashFxPiece()
          ? isSlashFxHiddenForCurrentAction(selectedSlashFxPiece())
          : false;
        if (el.slashFxActionVisibilityBtn) {
          el.slashFxActionVisibilityBtn.textContent = hiddenForAction
            ? `${fxContext.actionPrefix}显示${fxContext.label}`
            : `${fxContext.actionPrefix}隐藏${fxContext.label}`;
        }
        const slashFxParentLabel = el.slashFxParentRow?.querySelector('label[for="slashFxParentSelect"]');
        if (slashFxParentLabel) slashFxParentLabel.textContent = `${fxContext.label}临时父节点`;
        if (el.slashFxBindParentBtn) el.slashFxBindParentBtn.textContent = `绑定${fxContext.label}父节点`;
        if (el.slashFxUnbindParentBtn) el.slashFxUnbindParentBtn.textContent = `解绑${fxContext.label}父节点`;
        if (el.createSlashFxRigBtn) {
          el.createSlashFxRigBtn.textContent = `创建${slashEffectContext().label}骨骼`;
        }
      }

      function renderSpineUnitContextControls() {
        renderSpineUnitOptions();
        syncSpineUnitSelectValue();
      }

      function renderSpineUnitFeatureGroups() {
        if (el.swordsmanFeatureGroup) {
          el.swordsmanFeatureGroup.hidden = !isSlashFxUnit();
        }
        if (el.archerFeatureGroup) {
          el.archerFeatureGroup.hidden = state.currentUnitType !== "archer";
        }
        renderSlashFxContextLabels();
      }

      function renderAll() {
        resetRuntimeCaches();
        if (!drag || drag.type === "key" || !drag.hasMoved) {
          poseOverrides.clear();
        }
        syncAllBowRigs();
        syncCurrentActionFromTimeline();
        renderSpineUnitContextControls();
        renderSpineUnitFeatureGroups();
        renderActionList();
        renderNodeList();
        renderPieceList();
        renderPieceBonePicker();
        renderPieceParentPicker();
        renderProperties();
        renderBindingPanel();
        renderTimeline();
        renderStatus();
        renderStageWorldStatus();
        renderJsonPreview();
        drawStage();
      }

      function renderDragFrame() {
        resetRuntimeCaches();
        syncAllBowRigs();
        renderStatus();
        renderStageWorldStatus();
        drawStage();
      }

      function renderSpineUnitBindingControls() {
        if (el.createBowRigBtn) {
          el.createBowRigBtn.hidden = state.currentUnitType !== "archer";
        }
        if (el.createArrowRigBtn) {
          el.createArrowRigBtn.hidden = state.currentUnitType !== "archer";
        }
        if (el.createSlashFxRigBtn) {
          el.createSlashFxRigBtn.hidden = !isSlashFxUnit();
        }
      }

      function renderPlaybackFrame() {
        resetRuntimeCaches();
        poseOverrides.clear();
        syncAllBowRigs();
        renderTimeline();
        renderStatus();
        renderStageWorldStatus();
        drawStage();
      }

      function renderActionList() {
        if (!state.actions.length) {
          state.actions = [createActionSnapshot("idle")];
          state.selectedActionId = state.actions[0].id;
        }
        const selected = selectedAction();
        el.actionNameInput.value = selected?.name || "";
        el.actionList.innerHTML = "";
        state.actions.forEach((action) => {
          const button = document.createElement("button");
          button.className = `node-item action-item${action.id === state.selectedActionId ? " active" : ""}`;
          button.type = "button";
          button.dataset.id = action.id;
          button.innerHTML = `
            <span class="node-name">${escapeHtml(action.name)}</span>
            <span class="action-meta">${action.duration + 1} frames</span>
          `;
          button.addEventListener("click", () => selectAction(action.id));
          el.actionList.appendChild(button);
        });
      }

      function renderNodeList() {
        el.nodeList.innerHTML = "";
        sortedNodes().filter(isEditableBoneNode).forEach((node) => {
          const hiddenTag = isNodeVisibleAtFrame(node) ? "" : ' <span class="node-hidden">(hidden)</span>';
          const button = document.createElement("button");
          button.className = `node-item${node.id === state.selectedNodeId ? " active" : ""}`;
          button.type = "button";
          button.dataset.id = node.id;
          button.innerHTML = `
            <span class="node-depth">${"  ".repeat(node.depth)}</span>
            <span class="node-name">${escapeHtml(node.name)}${hiddenTag}</span>
            <span class="node-color" style="background:${node.color}"></span>
          `;
          button.addEventListener("click", () => {
            state.selectedNodeId = node.id;
            state.selectedKey = null;
            renderAll();
          });
          el.nodeList.appendChild(button);
        });
      }

      function resolveProjectImageSource(src, unitType = state.currentUnitType) {
        const value = String(src || "").trim();
        if (!value) return "";
        if (value.startsWith(legAssetPrefix)) {
          return legAssetUrl(value.slice(legAssetPrefix.length), unitType);
        }
        return value;
      }

      function registerCustomImage(id, name, src, options = {}) {
        const cleanup = normalizeImageCleanupMetadata(options.cleanup);
        state.customImages[id] = {
          name: String(name || id),
          src: String(src || ""),
          ...(cleanup ? { cleanup } : {}),
        };
        if (options.image instanceof HTMLImageElement) {
          options.image.onload = drawStage;
          warriorImages[id] = options.image;
          return;
        }
        const image = new Image();
        image.onload = drawStage;
        image.src = resolveProjectImageSource(src, options.unitType || state.currentUnitType);
        warriorImages[id] = image;
      }

      function registerLegAssetImage(filename, unitType = state.currentUnitType) {
        const cleanName = normalizeLegAssetFilename(filename);
        const id = `${legAssetPrefix}${cleanName}`;
        setWarriorImageSource(id, legAssetUrl(cleanName, unitType));
        return id;
      }

      function normalizeLegAssetFilename(filename) {
        const cleanName = String(filename || "")
          .trim()
          .replace(/\\/g, "/")
          .replace(/^\/+/, "");
        if (!cleanName) throw new Error("Enter a file name under src/faxian/leg");
        if (cleanName.includes("..") || cleanName.includes(":")) {
          throw new Error("Image path cannot escape src/faxian/leg");
        }
        if (!/\.(png|jpe?g|webp)$/i.test(cleanName)) {
          throw new Error("Only png, jpg, jpeg and webp are supported");
        }
        return cleanName;
      }

      function legAssetUrl(filename, unitType = state.currentUnitType) {
        const basePath = filename.startsWith("psd-imports/") ? rootLegAssetBasePath : spineUnitImageBasePath(unitType);
        return `${basePath}${filename
          .split("/")
          .map((part) => encodeURIComponent(part))
          .join("/")}`;
      }

      function restoreCustomImages(customImages, unitType = state.currentUnitType) {
        state.customImages = {};
        Object.entries(customImages || {}).forEach(([id, item]) => {
          if (!id.startsWith(customImagePrefix) || !item?.src) return;
          registerCustomImage(id, item.name || id, item.src, { unitType, cleanup: item.cleanup });
        });
      }

      function renderPieceList() {
        if (!el.pieceList) return;
        el.pieceList.innerHTML = "";
        const pieces = pieceNodes();
        pieces.forEach((node) => {
          const button = document.createElement("button");
          button.className = `node-item${node.id === state.selectedPieceNodeId ? " active" : ""}`;
          button.type = "button";
          button.dataset.id = node.id;
          const boundCount = boundBoneIdsForPiece(node).length;
          button.innerHTML = `
            <span class="node-depth">${boundCount}</span>
            <span class="node-name">${escapeHtml(pieceLabel(node))}</span>
            <span class="node-color" style="background:${node.color || "#f5c84b"}"></span>
          `;
          button.addEventListener("click", () => selectPiece(node.id));
          el.pieceList.appendChild(button);
        });
        el.deletePieceBtn.disabled = !selectedPieceNode();
      }

      function pieceNodes() {
        return cachedPieceNodes();
      }

      function pieceLabel(node) {
        const image = node.attachment?.image || "image";
        return `${node.name || node.id} / ${image}`;
      }

      function selectPiece(nodeId) {
        const node = state.nodes.find((item) => item.id === nodeId && item.attachment);
        if (!node) return;
        state.selectedPieceNodeId = node.id;
        state.selectedNodeId = node.id;
        state.selectedKey = null;
        renderAll();
      }

      function selectedPieceNode() {
        return state.nodes.find((node) => node.id === state.selectedPieceNodeId && node.attachment) || null;
      }

      function isTransformLockedNode(node) {
        return Boolean(node?.lockedTransform);
      }

      function isPieceTransformLocked(node) {
        if (!node?.attachment) return isTransformLockedNode(node);
        if (node.role === spearmanFistPieceRole) return false;
        return Boolean(node?.lockedTransform);
      }

      function isArrowPieceNode(node) {
        return Boolean(node?.attachment && node.role === "arrow-piece");
      }

      function isSlashFxPieceNode(node) {
        return Boolean(node?.attachment && node.role === "slash-fx-piece");
      }

      function arrowCarrierBoneForPiece(piece) {
        const parentBoneId = piece?.attachment?.restPart?.parentBoneId
          ? String(piece.attachment.restPart.parentBoneId)
          : null;
        if (parentBoneId) {
          const node = cachedNodeById(parentBoneId);
          return node && !node.attachment ? node : null;
        }
        const skinBoneId = piece?.attachment?.skinBoneIds?.[0] ? String(piece.attachment.skinBoneIds[0]) : null;
        if (skinBoneId) {
          const node = cachedNodeById(skinBoneId);
          return node && !node.attachment ? node : null;
        }
        return null;
      }

      function proxyHitForArrowPieceBody(piece) {
        if (piece?.role !== "arrow-piece") return null;
        const carrier = arrowCarrierBoneForPiece(piece);
        if (!carrier) return null;
        return { type: "arrow-piece-bone", node: carrier, piece };
      }

      function arrowPieceForNode(node) {
        if (isArrowPieceNode(node)) return node;
        if (!node || node.attachment) return null;
        ensureRigPieceCaches();
        return runtimeCache.arrowPieceByCarrierId.get(node.id) || null;
      }

      function selectedArrowPiece() {
        return arrowPieceForNode(selectedPieceNode()) || arrowPieceForNode(selectedNode()) || null;
      }

      function slashFxCarrierBoneForPiece(piece) {
        const parentBoneId = piece?.attachment?.restPart?.parentBoneId
          ? String(piece.attachment.restPart.parentBoneId)
          : null;
        if (parentBoneId) {
          const node = cachedNodeById(parentBoneId);
          return node && !node.attachment ? node : null;
        }
        const skinBoneId = piece?.attachment?.skinBoneIds?.[0] ? String(piece.attachment.skinBoneIds[0]) : null;
        if (skinBoneId) {
          const node = cachedNodeById(skinBoneId);
          return node && !node.attachment ? node : null;
        }
        return null;
      }

      function proxyHitForSlashFxPieceBody(piece) {
        if (piece?.role !== "slash-fx-piece") return null;
        const carrier = slashFxCarrierBoneForPiece(piece);
        if (!carrier) return null;
        return { type: "slash-fx-piece-bone", node: carrier, piece };
      }

      function slashFxPieceForNode(node) {
        if (isSlashFxPieceNode(node)) return node;
        if (!node || node.attachment) return null;
        ensureRigPieceCaches();
        return runtimeCache.slashFxPieceByCarrierId.get(node.id) || null;
      }

      function selectedSlashFxPiece() {
        return slashFxPieceForNode(selectedPieceNode()) || slashFxPieceForNode(selectedNode()) || null;
      }

      function slashFxRigNodesForPiece(piece) {
        const bone = slashFxCarrierBoneForPiece(piece);
        return [bone, piece].filter(Boolean);
      }

      function slashFxCarrierBone() {
        const piece = selectedSlashFxPiece();
        return piece ? slashFxCarrierBoneForPiece(piece) : null;
      }

      function arrowRigNodesForPiece(piece) {
        const bone = arrowCarrierBoneForPiece(piece);
        return [bone, piece].filter(Boolean);
      }

      function arrowCarrierBone() {
        const piece = selectedArrowPiece();
        return piece ? arrowCarrierBoneForPiece(piece) : null;
      }

      function arrowGripLocalForPiece(piece) {
        const attachment = piece?.attachment;
        const restPart = attachment?.restPart;
        const image = warriorImages[attachment?.image];
        const width = Math.max(1, image?.naturalWidth || image?.width || 0);
        const height = Math.max(1, image?.naturalHeight || image?.height || 0);
        if (!restPart || !width || !height) return null;
        const candidates =
          width >= height
            ? [
                { x: 0, y: height * 0.5 },
                { x: width, y: height * 0.5 },
              ]
            : [
                { x: width * 0.5, y: 0 },
                { x: width * 0.5, y: height },
              ];
        let best = null;
        candidates.forEach((candidate) => {
          const local = imagePixelToRestWorld(restPart, { width, height }, candidate.x, candidate.y);
          const distance = Math.hypot(local.x, local.y);
          if (!best || distance < best.distance) best = { x: local.x, y: local.y, distance };
        });
        return best ? { x: best.x, y: best.y } : null;
      }

      function slashFxGripLocalForPiece(piece) {
        const attachment = piece?.attachment;
        const restPart = attachment?.restPart;
        const image = warriorImages[attachment?.image];
        const width = Math.max(1, image?.naturalWidth || image?.width || 0);
        const height = Math.max(1, image?.naturalHeight || image?.height || 0);
        if (!restPart || !width || !height) return null;
        const candidates =
          width >= height
            ? [
                { x: 0, y: height * 0.5 },
                { x: width, y: height * 0.5 },
              ]
            : [
                { x: width * 0.5, y: 0 },
                { x: width * 0.5, y: height },
              ];
        let best = null;
        candidates.forEach((candidate) => {
          const local = imagePixelToRestWorld(restPart, { width, height }, candidate.x, candidate.y);
          const distance = Math.hypot(local.x, local.y);
          if (!best || distance < best.distance) best = { x: local.x, y: local.y, distance };
        });
        return best ? { x: best.x, y: best.y } : null;
      }

      function arrowGripWorldPointForNode(node, frame = state.currentFrame) {
        const pose = worldPose(node, frame);
        if (!pose) return null;
        const gripLocal = arrowGripLocalForPiece(arrowPieceForNode(node));
        if (!gripLocal) return { x: pose.worldX, y: pose.worldY };
        const rad = (pose.worldRotation * Math.PI) / 180;
        return {
          x: pose.worldX + gripLocal.x * pose.worldScaleX * Math.cos(rad) - gripLocal.y * pose.worldScaleY * Math.sin(rad),
          y: pose.worldY + gripLocal.x * pose.worldScaleX * Math.sin(rad) + gripLocal.y * pose.worldScaleY * Math.cos(rad),
        };
      }

      function slashFxGripWorldPointForNode(node, frame = state.currentFrame) {
        const pose = worldPose(node, frame);
        if (!pose) return null;
        const gripLocal = slashFxGripLocalForPiece(slashFxPieceForNode(node));
        if (!gripLocal) return { x: pose.worldX, y: pose.worldY };
        const rad = (pose.worldRotation * Math.PI) / 180;
        return {
          x: pose.worldX + gripLocal.x * pose.worldScaleX * Math.cos(rad) - gripLocal.y * pose.worldScaleY * Math.sin(rad),
          y: pose.worldY + gripLocal.x * pose.worldScaleX * Math.sin(rad) + gripLocal.y * pose.worldScaleY * Math.cos(rad),
        };
      }

      function normalizeArrowVisibilityTrack(track, duration = state.duration) {
        if (!Array.isArray(track)) return [];
        return track
          .map((item) => ({
            frame: clampFrameToDuration(item.frame, duration),
            visible: Boolean(item.visible),
          }))
          .sort((a, b) => a.frame - b.frame)
          .filter((item, index, array) => index === array.findIndex((entry) => entry.frame === item.frame));
      }

      function cloneArrowVisibilityTracks(tracks, duration = state.duration) {
        return Object.fromEntries(
          Object.entries(tracks || {}).map(([pieceId, track]) => [pieceId, normalizeArrowVisibilityTrack(track, duration)]),
        );
      }

      function arrowVisibilityTrackForPiece(piece) {
        return cachedNormalizedTrack(
          state.arrowVisibilityTracks?.[piece?.id],
          state.duration,
          runtimeCache.normalizedArrowVisibilityTracks,
          normalizeArrowVisibilityTrack,
        );
      }

      function normalizeArrowParentTrack(track, duration = state.duration) {
        if (!Array.isArray(track)) return [];
        const byFrame = new Map();
        track.forEach((item) => {
          byFrame.set(clampFrameToDuration(item.frame, duration), {
            frame: clampFrameToDuration(item.frame, duration),
            parentId: item.parentId ? String(item.parentId) : null,
          });
        });
        return [...byFrame.values()].sort((a, b) => a.frame - b.frame);
      }

      function cloneArrowParentTracks(tracks, duration = state.duration) {
        return Object.fromEntries(
          Object.entries(tracks || {}).map(([pieceId, track]) => [pieceId, normalizeArrowParentTrack(track, duration)]),
        );
      }

      function arrowParentTrackForPiece(piece) {
        return cachedNormalizedTrack(
          state.arrowParentTracks?.[piece?.id],
          state.duration,
          runtimeCache.normalizedArrowParentTracks,
          normalizeArrowParentTrack,
        );
      }

      function normalizeSlashFxVisibilityTrack(track, duration = state.duration) {
        if (!Array.isArray(track)) return [];
        return track
          .map((item) => ({
            frame: clampFrameToDuration(item.frame, duration),
            visible: Boolean(item.visible),
          }))
          .sort((a, b) => a.frame - b.frame)
          .filter((item, index, array) => index === array.findIndex((entry) => entry.frame === item.frame));
      }

      function cloneSlashFxVisibilityTracks(tracks, duration = state.duration) {
        return Object.fromEntries(
          Object.entries(tracks || {}).map(([pieceId, track]) => [pieceId, normalizeSlashFxVisibilityTrack(track, duration)]),
        );
      }

      function slashFxVisibilityTrackForPiece(piece) {
        return cachedNormalizedTrack(
          state.slashFxVisibilityTracks?.[piece?.id],
          state.duration,
          runtimeCache.normalizedSlashFxVisibilityTracks,
          normalizeSlashFxVisibilityTrack,
        );
      }

      function normalizeSlashFxParentTrack(track, duration = state.duration) {
        if (!Array.isArray(track)) return [];
        const byFrame = new Map();
        track.forEach((item) => {
          const frame = clampFrameToDuration(item.frame, duration);
          byFrame.set(frame, {
            frame,
            parentId: item.parentId ? String(item.parentId) : null,
          });
        });
        return [...byFrame.values()].sort((a, b) => a.frame - b.frame);
      }

      function cloneSlashFxParentTracks(tracks, duration = state.duration) {
        return Object.fromEntries(
          Object.entries(tracks || {}).map(([pieceId, track]) => [pieceId, normalizeSlashFxParentTrack(track, duration)]),
        );
      }

      function cloneSlashFxActionHiddenMap(map) {
        return Object.fromEntries(
          Object.entries(map || {}).filter(([pieceId, hidden]) => pieceId && hidden === true).map(([pieceId]) => [pieceId, true]),
        );
      }

      function slashFxParentTrackForPiece(piece) {
        return cachedNormalizedTrack(
          state.slashFxParentTracks?.[piece?.id],
          state.duration,
          runtimeCache.normalizedSlashFxParentTracks,
          normalizeSlashFxParentTrack,
        );
      }

      function isSlashFxHiddenForCurrentAction(piece) {
        return Boolean(piece?.id && state.slashFxActionHiddenMap?.[piece.id]);
      }

      function lastTrackEntryAtOrBefore(track, frame) {
        for (let index = track.length - 1; index >= 0; index -= 1) {
          if (track[index].frame <= frame) return track[index];
        }
        return null;
      }

      function firstTrackEntryAfter(track, frame) {
        for (let index = 0; index < track.length; index += 1) {
          if (track[index].frame > frame) return track[index];
        }
        return null;
      }

      function legacyArrowVisibilityTrackForPiece(piece) {
        const [bone] = arrowRigNodesForPiece(piece);
        const pieceTrack = normalizeArrowVisibilityTrack(
          (state.timelines[piece?.id] || []).filter((item) => typeof item.visible === "boolean"),
        );
        if (pieceTrack.length) return pieceTrack;
        return normalizeArrowVisibilityTrack(
          (state.timelines[bone?.id] || []).filter((item) => typeof item.visible === "boolean"),
        );
      }

      function arrowVisibilityAtFrame(piece, frame = state.currentFrame) {
        if (!piece) return true;
        const track = arrowVisibilityTrackForPiece(piece);
        const effectiveTrack = track.length ? track : legacyArrowVisibilityTrackForPiece(piece);
        if (!effectiveTrack.length) return true;
        const previous = lastTrackEntryAtOrBefore(effectiveTrack, frame);
        if (previous) return previous.visible;
        return !effectiveTrack[0].visible;
      }

      function arrowParentAtFrame(piece, frame = state.currentFrame) {
        if (!piece) return null;
        const track = arrowParentTrackForPiece(piece);
        const previous = lastTrackEntryAtOrBefore(track, frame);
        return previous?.parentId || null;
      }

      function arrowParentChangeBetweenFrames(piece, startFrame, endFrame) {
        if (!piece) return null;
        return arrowParentTrackForPiece(piece).find((item) => item.frame > startFrame && item.frame <= endFrame) || null;
      }

      function slashFxVisibilityAtFrame(piece, frame = state.currentFrame) {
        if (!piece) return false;
        if (isSlashFxHiddenForCurrentAction(piece)) return false;
        const track = slashFxVisibilityTrackForPiece(piece);
        if (!track.length) return false;
        const previous = lastTrackEntryAtOrBefore(track, frame);
        return previous ? previous.visible : false;
      }

      function slashFxAlphaAtFrame(piece, frame = state.currentFrame) {
        if (!piece) return 0;
        if (isSlashFxHiddenForCurrentAction(piece)) return 0;
        const track = slashFxVisibilityTrackForPiece(piece);
        if (!track.length) return 0;
        const appearFadeFrames = 2;
        const disappearFadeFrames = 5;
        const previous = lastTrackEntryAtOrBefore(track, frame);
        const entryBeforePrevious =
          previous ? lastTrackEntryAtOrBefore(track, Math.max(-1, previous.frame - 1)) : null;
        if (previous && !previous.visible && entryBeforePrevious?.visible && frame <= previous.frame + disappearFadeFrames) {
          const fadeT = Math.max(0, Math.min(1, (frame - previous.frame) / disappearFadeFrames));
          return 1 - fadeT;
        }
        const next = firstTrackEntryAfter(track, frame);
        if (next && next.visible && frame >= next.frame - appearFadeFrames) {
          const fadeT = Math.max(0, Math.min(1, (frame - (next.frame - appearFadeFrames)) / appearFadeFrames));
          return fadeT;
        }
        return slashFxVisibilityAtFrame(piece, frame) ? 1 : 0;
      }

      function slashFxParentAtFrame(piece, frame = state.currentFrame) {
        if (!piece) return null;
        const track = slashFxParentTrackForPiece(piece);
        const previous = lastTrackEntryAtOrBefore(track, frame);
        return previous?.parentId || null;
      }

      function slashFxParentChangeBetweenFrames(piece, startFrame, endFrame) {
        if (!piece) return null;
        return (
          slashFxParentTrackForPiece(piece).find((item) => item.frame > startFrame && item.frame <= endFrame) || null
        );
      }

      function effectiveParentIdForNode(node, frame = state.currentFrame) {
        if (!node) return null;
        if (node.attachment) return node.parentId || null;
        const arrowPiece = arrowPieceForNode(node);
        if (arrowPiece) return arrowParentAtFrame(arrowPiece, frame);
        const slashFxPiece = slashFxPieceForNode(node);
        if (slashFxPiece) return slashFxParentAtFrame(slashFxPiece, frame);
        return node.parentId || null;
      }

      function isTempParentBoundArrowCarrier(node, frame = state.currentFrame) {
        if (!node || node.attachment) return false;
        const arrowPiece = arrowPieceForNode(node);
        if (!arrowPiece) return false;
        return Boolean(arrowParentAtFrame(arrowPiece, frame));
      }

      function isTempParentBoundSlashFxCarrier(node, frame = state.currentFrame) {
        if (!node || node.attachment) return false;
        const slashFxPiece = slashFxPieceForNode(node);
        if (!slashFxPiece) return false;
        return Boolean(slashFxParentAtFrame(slashFxPiece, frame));
      }

      function participatesInGenericJointSolver(node, frame = state.currentFrame) {
        if (isBowRigNode(node)) return false;
        if (node?.role === "piece" || node?.lockedTransform) return false;
        return !isTempParentBoundArrowCarrier(node, frame) && !isTempParentBoundSlashFxCarrier(node, frame);
      }

      function effectiveAttachmentAlpha(node, frame = state.currentFrame) {
        const baseAlpha = Math.max(0, Math.min(1, Number(node?.attachment?.alpha ?? 1)));
        const slashFxPiece = slashFxPieceForNode(node);
        if (slashFxPiece) {
          if (isBindingMode()) return baseAlpha;
          const slashFxAlpha = slashFxAlphaAtFrame(slashFxPiece, frame);
          if (node.id === state.selectedNodeId || slashFxPiece.id === state.selectedPieceNodeId) {
            return Math.max(baseAlpha * slashFxAlpha, Math.min(baseAlpha, 0.35));
          }
          return baseAlpha * slashFxAlpha;
        }
        return baseAlpha;
      }

      function boundBoneIdsForPiece(piece) {
        if (!piece?.attachment) return [];
        if (piece.attachment.fullSkin) {
          return (piece.attachment.skinBoneIds || []).filter((id) => state.nodes.some((node) => node.id === id));
        }
        const ids = [piece.id, piece.attachment.chainTo].filter(Boolean);
        return [...new Set(ids)];
      }

      function bindBoneToSelectedPiece(nodeId) {
        if (!isBindingMode()) return;
        const piece = selectedPieceNode();
        if (!piece?.attachment?.fullSkin) return;
        const ids = new Set(piece.attachment.skinBoneIds || []);
        ids.add(nodeId);
        piece.attachment.skinBoneIds = [...ids];
      }

      function renderPieceBonePicker() {
        const select = el.pieceBoneSelect;
        const button = el.togglePieceBoneBindingBtn;
        const piece = selectedPieceNode();
        const bones = state.nodes.filter(isEditableBoneNode);
        const previous = select.value;
        const boundIds = new Set(piece?.attachment?.skinBoneIds || []);
        select.replaceChildren();
        bones.forEach((bone) => {
          const option = document.createElement("option");
          option.value = bone.id;
          option.textContent = (boundIds.has(bone.id) ? "✓ " : "") + (bone.name || bone.id);
          select.appendChild(option);
        });
        if (bones.some((bone) => bone.id === previous)) select.value = previous;
        select.disabled = !isBindingMode() || !piece?.attachment?.fullSkin || !bones.length;
        button.disabled = select.disabled;
        button.textContent = boundIds.has(select.value) ? "解除该骨骼绑定" : "绑定该骨骼";
      }

      function toggleSelectedPieceBoneBinding() {
        const piece = selectedPieceNode();
        const boneId = el.pieceBoneSelect.value;
        if (!isBindingMode() || !piece?.attachment?.fullSkin || !state.nodes.some((node) => node.id === boneId && isEditableBoneNode(node))) return;
        const ids = new Set(piece.attachment.skinBoneIds || []);
        const wasBound = ids.has(boneId);
        if (wasBound) ids.delete(boneId);
        else ids.add(boneId);
        piece.attachment.skinBoneIds = [...ids];
        renderAll();
        toast(wasBound ? "已解除当前物块的骨骼绑定。" : "已将骨骼绑定到当前物块。");
      }

      function renderPieceParentPicker() {
        const select = el.pieceParentSelect;
        const piece = selectedPieceNode();
        select.replaceChildren();
        const none = document.createElement("option");
        none.value = ""; none.textContent = "无父级"; select.appendChild(none);
        state.nodes.forEach((node) => {
          const types = [];
          if (node.attachment?.fullSkin && node.attachment.restPart && node.id !== piece?.id && !wouldCreatePieceParentCycle(piece, "piece", node.id)) types.push("piece");
          if (isEditableBoneNode(node)) types.push("bone");
          types.forEach((type) => {
            const option = document.createElement("option");
            option.value = type + ":" + node.id;
            option.textContent = (type === "piece" ? "物块：" : "骨骼：") + (node.name || node.id);
            select.appendChild(option);
          });
        });
        const part = piece?.attachment?.restPart;
        select.value = part?.rigidParentId ? part.rigidParentType + ":" + part.rigidParentId : "";
        select.disabled = !isBindingMode() || !piece?.attachment?.fullSkin || !part || isPieceTransformLocked(piece);
      }

      function detachRigidChildren(parentId, parentType) {
        state.nodes.forEach((piece) => {
          const part = piece.attachment?.restPart;
          if (part?.rigidParentId === parentId && part.rigidParentType === parentType) setPieceRigidParent(piece, null, null);
        });
      }

      function boundSkinBoneIdsExcludingPiece(pieceId = null) {
        const ids = new Set();
        pieceNodes().forEach((piece) => {
          if (!piece?.attachment?.fullSkin) return;
          if (pieceId && piece.id === pieceId) return;
          (piece.attachment.skinBoneIds || []).forEach((boneId) => {
            if (boneId) ids.add(String(boneId));
          });
        });
        return ids;
      }

      function cross2d(a, b, c) {
        return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      }

      function onSegment(a, b, point) {
        return (
          point.x >= Math.min(a.x, b.x) - 0.001 &&
          point.x <= Math.max(a.x, b.x) + 0.001 &&
          point.y >= Math.min(a.y, b.y) - 0.001 &&
          point.y <= Math.max(a.y, b.y) + 0.001
        );
      }

      function lineSegmentsIntersect(a1, a2, b1, b2) {
        const d1 = cross2d(a1, a2, b1);
        const d2 = cross2d(a1, a2, b2);
        const d3 = cross2d(b1, b2, a1);
        const d4 = cross2d(b1, b2, a2);
        if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
          return true;
        }
        if (Math.abs(d1) <= 0.001 && onSegment(a1, a2, b1)) return true;
        if (Math.abs(d2) <= 0.001 && onSegment(a1, a2, b2)) return true;
        if (Math.abs(d3) <= 0.001 && onSegment(b1, b2, a1)) return true;
        if (Math.abs(d4) <= 0.001 && onSegment(b1, b2, a2)) return true;
        return false;
      }

      function pieceContainsBoneBindPose(piece, node) {
        const polygon = pieceCorners(piece);
        if (!polygon?.length || !node || node.attachment) return false;
        const pose = restWorldPose(node);
        const start = { x: pose.worldX, y: pose.worldY };
        const end = endPoint(pose);
        const middle = { x: (start.x + end.x) * 0.5, y: (start.y + end.y) * 0.5 };
        if (pointInPolygon(start, polygon) || pointInPolygon(end, polygon) || pointInPolygon(middle, polygon)) {
          return true;
        }
        for (let index = 0; index < polygon.length; index += 1) {
          const next = polygon[(index + 1) % polygon.length];
          if (lineSegmentsIntersect(start, end, polygon[index], next)) {
            return true;
          }
        }
        return false;
      }

      function autoBindableBoneIdsForSelectedPiece(piece = selectedPieceNode()) {
        if (!piece?.attachment?.fullSkin) return [];
        const currentIds = new Set((piece.attachment.skinBoneIds || []).map((id) => String(id)));
        const boundElsewhereIds = boundSkinBoneIdsExcludingPiece(piece.id);
        return state.nodes
          .filter((node) => node && !node.attachment && !isTransformLockedNode(node) && node.visible !== false)
          .filter((node) => !currentIds.has(node.id) && !boundElsewhereIds.has(node.id))
          .filter((node) => pieceContainsBoneBindPose(piece, node))
          .map((node) => node.id);
      }

      function autoBindUnboundBonesToSelectedPiece() {
        if (!isBindingMode()) {
          toast("请先进入绑定管理。");
          return;
        }
        const piece = selectedPieceNode();
        if (!piece?.attachment?.fullSkin) {
          toast("请先选择一个可蒙皮的贴图。");
          return;
        }
        const candidateIds = autoBindableBoneIdsForSelectedPiece(piece);
        if (!candidateIds.length) {
          toast("当前贴图范围内没有可自动绑定的未绑骨骼。");
          return;
        }
        const ids = new Set(piece.attachment.skinBoneIds || []);
        candidateIds.forEach((boneId) => ids.add(boneId));
        piece.attachment.skinBoneIds = [...ids];
        renderAll();
        toast(`已自动绑定 ${candidateIds.length} 根未绑骨骼。`);
      }

      function pieceTransform(piece) {
        const attachment = piece?.attachment;
        if (!attachment) return null;
        if (attachment.fullSkin) {
          const restPart = resolveRestPartTransform(attachment.restPart, false) || attachment.restPart || {};
          return {
            x: restPart.x || 0,
            y: restPart.y || 0,
            scale: restPart.scale || 1,
            rotation: restPart.rotation || 0,
          };
        }
        const image = warriorImages[getAttachmentImageForFrame(piece)];
        const naturalWidth = Math.max(1, image?.naturalWidth || image?.width || attachment.width || 48);
        return {
          x: attachment.offsetX || 0,
          y: attachment.offsetY || 0,
          scale: Math.max(0.01, (attachment.width || 48) / naturalWidth),
          rotation: attachment.rotationOffset || 0,
        };
      }

      function setPieceTransformPatch(patch, shouldRender = true) {
        const piece = selectedPieceNode();
        if (!piece?.attachment) return;
        if (isPieceTransformLocked(piece)) return;
        if (piece.attachment.fullSkin) {
          piece.attachment.restPart = setResolvedRestPartTransform(
            piece.attachment.restPart || {
              partId: piece.id,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              anchorX: 0.5,
              anchorY: 0.5,
              parentBoneId: null,
            },
            {
              ...(patch.x !== undefined ? { x: patch.x } : {}),
              ...(patch.y !== undefined ? { y: patch.y } : {}),
              ...(patch.scale !== undefined ? { scale: Math.max(0.01, patch.scale) } : {}),
              ...(patch.rotation !== undefined ? { rotation: patch.rotation } : {}),
            },
            false,
          );
        } else {
          const image = warriorImages[getAttachmentImageForFrame(piece)];
          const naturalWidth = Math.max(1, image?.naturalWidth || image?.width || piece.attachment.width || 48);
          piece.attachment = normalizeAttachment({
            ...piece.attachment,
            ...(patch.x !== undefined ? { offsetX: patch.x } : {}),
            ...(patch.y !== undefined ? { offsetY: patch.y } : {}),
            ...(patch.scale !== undefined ? { width: Math.max(1, naturalWidth * patch.scale) } : {}),
            ...(patch.rotation !== undefined ? { rotationOffset: patch.rotation } : {}),
          });
        }
        dynamicScarves.clear();
        if (shouldRender) renderAll();
      }

      function renderProperties() {
        const node = selectedNode();
        const disabled = !node;
        const transformLocked = isTransformLockedNode(node);
        renderIndependentBonePicker();
        [
          el.nodeNameInput,
          el.parentSelect,
          el.xInput,
          el.yInput,
          el.rotationInput,
          el.lengthInput,
          el.scaleXInput,
          el.scaleYInput,
          el.colorInput,
          el.attachmentImageSelect,
          el.attachmentVariantSelect,
          el.attachmentLegAssetSelect,
          el.attachmentVariantAddBtn,
          el.attachmentVariantImportBtn,
          el.attachmentVariantBrowseBtn,
          el.attachmentVariantDefaultBtn,
          el.attachmentVariantRemoveBtn,
          el.attachmentImageKeySelect,
          el.attachmentImageKeySetBtn,
          el.attachmentImageKeyDeleteBtn,
          el.keyframeBtn,
          el.deleteNodeBtn,
        ].forEach((input) => {
          input.disabled = disabled;
        });
        if (!node) return;
        const pose = isBindingMode() ? getRestLocalPose(node) : getLocalPose(node);
        const bowNodes = bowRigNodesForNode(node);
        const bowRig = bowNodes?.control ? ensureBowRigModel(bowNodes.control)?.rig : null;
        el.nodeNameInput.value = node.name;
        el.xInput.value = round(pose.x);
        el.yInput.value = round(pose.y);
        el.rotationInput.value = round(bowRig?.groupRotation ?? bowRig?.angle ?? pose.rotation);
        el.lengthInput.value = round(pose.length);
        el.scaleXInput.value = round(pose.scaleX, 2);
        el.scaleYInput.value = round(pose.scaleY, 2);
        el.colorInput.value = node.color;
        [el.parentSelect, el.xInput, el.yInput, el.rotationInput, el.lengthInput, el.scaleXInput, el.scaleYInput].forEach(
          (input) => {
            if (input) input.disabled = disabled || transformLocked;
          },
        );
        if (el.attachmentImageSelect) {
          el.attachmentImageSelect.disabled = disabled || transformLocked;
        }
        renderAttachmentProperties(node);
        const arrowPiece = selectedArrowPiece();
        if (el.arrowVisibilityRow) el.arrowVisibilityRow.hidden = !arrowPiece || isBindingMode();
        if (el.arrowShowBtn) el.arrowShowBtn.disabled = !arrowPiece || isBindingMode();
        if (el.arrowHideBtn) el.arrowHideBtn.disabled = !arrowPiece || isBindingMode();
        if (el.arrowResetActionVisibilityBtn) el.arrowResetActionVisibilityBtn.disabled = !arrowPiece || isBindingMode();
        const carrier = arrowPiece ? arrowCarrierBoneForPiece(arrowPiece) : null;
        if (el.arrowParentRow) el.arrowParentRow.hidden = !arrowPiece || isBindingMode();
        if (el.arrowParentSelect) {
          el.arrowParentSelect.innerHTML = '<option value="">无临时父节点</option>';
          if (arrowPiece && carrier) {
            const effectiveParentId = arrowParentAtFrame(arrowPiece);
            sortedNodes()
              .filter(
                (item) =>
                  !item.attachment &&
                  item.id !== carrier.id &&
                  !isDescendant(item.id, carrier.id),
              )
              .forEach((item) => {
                const option = document.createElement("option");
                option.value = item.id;
                option.textContent = `${"  ".repeat(item.depth)}${item.name}`;
                option.selected = item.id === effectiveParentId;
                el.arrowParentSelect.appendChild(option);
              });
          }
          el.arrowParentSelect.disabled = !arrowPiece || isBindingMode();
        }
        if (el.arrowBindParentBtn) {
          el.arrowBindParentBtn.disabled = !arrowPiece || isBindingMode();
        }
        if (el.arrowUnbindParentBtn) {
          el.arrowUnbindParentBtn.disabled = !arrowPiece || isBindingMode() || !arrowParentAtFrame(arrowPiece);
        }

        el.parentSelect.innerHTML = '<option value=""></option>';
        const slashFxPiece = selectedSlashFxPiece();
        const fxContext = slashEffectContext();
        if (el.slashFxVisibilityRow) el.slashFxVisibilityRow.hidden = !slashFxPiece || isBindingMode();
        if (el.slashFxShowBtn) el.slashFxShowBtn.disabled = !slashFxPiece || isBindingMode();
        if (el.slashFxHideBtn) el.slashFxHideBtn.disabled = !slashFxPiece || isBindingMode();
        if (el.slashFxResetActionVisibilityBtn) {
          el.slashFxResetActionVisibilityBtn.disabled = !slashFxPiece || isBindingMode();
        }
        if (el.slashFxActionVisibilityBtn) {
          const hiddenForAction = slashFxPiece ? isSlashFxHiddenForCurrentAction(slashFxPiece) : false;
          el.slashFxActionVisibilityBtn.disabled = !slashFxPiece || isBindingMode();
          el.slashFxActionVisibilityBtn.textContent = hiddenForAction
            ? `${fxContext.actionPrefix}显示${fxContext.label}`
            : `${fxContext.actionPrefix}隐藏${fxContext.label}`;
          el.slashFxActionVisibilityBtn.classList.toggle("active", hiddenForAction);
        }
        const slashFxCarrier = slashFxPiece ? slashFxCarrierBoneForPiece(slashFxPiece) : null;
        if (el.slashFxParentRow) el.slashFxParentRow.hidden = !slashFxPiece || isBindingMode();
        if (el.slashFxParentSelect) {
          el.slashFxParentSelect.innerHTML = '<option value="">无临时父节点</option>';
          if (slashFxPiece && slashFxCarrier) {
            const effectiveParentId = slashFxParentAtFrame(slashFxPiece);
            sortedNodes()
              .filter(
                (item) =>
                  !item.attachment &&
                  item.id !== slashFxCarrier.id &&
                  !isDescendant(item.id, slashFxCarrier.id),
              )
              .forEach((item) => {
                const option = document.createElement("option");
                option.value = item.id;
                option.textContent = `${"  ".repeat(item.depth)}${item.name}`;
                option.selected = item.id === effectiveParentId;
                el.slashFxParentSelect.appendChild(option);
              });
          }
          el.slashFxParentSelect.disabled = !slashFxPiece || isBindingMode();
        }
        if (el.slashFxBindParentBtn) {
          el.slashFxBindParentBtn.disabled = !slashFxPiece || isBindingMode();
        }
        if (el.slashFxUnbindParentBtn) {
          el.slashFxUnbindParentBtn.disabled =
            !slashFxPiece || isBindingMode() || !slashFxParentAtFrame(slashFxPiece);
        }

        sortedNodes()
          .filter((item) => item.id !== node.id && !isDescendant(item.id, node.id))
          .forEach((item) => {
            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = `${"  ".repeat(item.depth)}${item.name}`;
            option.selected = item.id === node.parentId;
            el.parentSelect.appendChild(option);
          });
      }

      function renderAttachmentProperties(node) {
        const context = attachmentEditContext(node);
        const attachment = selectedAttachmentView(node);
        const transformLocked = context.owner?.attachment
          ? isPieceTransformLocked(context.owner)
          : isTransformLockedNode(context.owner);
        const scarfInputs = [
          el.attachmentScarfEnabledInput,
          el.attachmentScarfSplitInput,
          el.attachmentScarfRootXInput,
          el.attachmentScarfRootYInput,
          el.attachmentScarfTipXInput,
          el.attachmentScarfTipYInput,
        ];
        const springInputs = [
          el.attachmentScarfStiffnessInput,
          el.attachmentScarfDampingInput,
          el.attachmentScarfGravityInput,
          el.attachmentScarfWaveInput,
        ];
        const hemInputs = [
          el.attachmentHemEnabledInput,
          el.attachmentHemXInput,
          el.attachmentHemYInput,
          el.attachmentHemLengthInput,
          el.attachmentHemAngleInput,
        ];
        const attachmentInputs = [
          el.attachmentOffsetXInput,
          el.attachmentOffsetYInput,
          el.attachmentWidthInput,
          el.attachmentLengthScaleInput,
          el.attachmentRotationInput,
          el.attachmentAlphaInput,
          el.attachmentLayerInput,
          el.attachmentAnchorXInput,
          el.attachmentSegmentsInput,
          el.attachmentReverseInput,
          ...scarfInputs,
          ...springInputs,
          ...hemInputs,
        ];
        const variants = attachmentImageVariants(attachment);
        const legAssetOptions = availableLegAssetOptions();
        const selectedLegAssetValue = el.attachmentLegAssetSelect?.value || "";
        const attachmentSwapKey = attachmentImageKeyAtFrame(context.owner, state.currentFrame);
        el.attachmentImageSelect.value = attachment?.image || "";
        attachmentInputs.forEach((input) => {
          input.disabled = !attachment || transformLocked;
        });
        if (el.attachmentVariantSelect) {
          el.attachmentVariantSelect.innerHTML = "";
          variants.forEach((image) => {
            const option = document.createElement("option");
            option.value = image;
            option.textContent = image;
            option.selected = image === (el.attachmentVariantSelect.value || attachment?.image || "");
            el.attachmentVariantSelect.appendChild(option);
          });
          if (!variants.length) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "无可用贴图";
            el.attachmentVariantSelect.appendChild(option);
          }
          el.attachmentVariantSelect.value = variants.includes(el.attachmentVariantSelect.value)
            ? el.attachmentVariantSelect.value
            : attachment?.image || variants[0] || "";
          el.attachmentVariantSelect.disabled = !attachment || transformLocked;
        }
        if (el.attachmentLegAssetSelect) {
          el.attachmentLegAssetSelect.innerHTML = "";
          legAssetOptions.forEach((imagePath) => {
            const option = document.createElement("option");
            option.value = imagePath;
            option.textContent = imagePath;
            option.selected = imagePath === selectedLegAssetValue;
            el.attachmentLegAssetSelect.appendChild(option);
          });
          if (!legAssetOptions.length) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "无可用 leg 贴图";
            el.attachmentLegAssetSelect.appendChild(option);
          }
          el.attachmentLegAssetSelect.value = legAssetOptions.includes(selectedLegAssetValue)
            ? selectedLegAssetValue
            : legAssetOptions[0] || "";
          el.attachmentLegAssetSelect.disabled = !attachment || transformLocked || !legAssetOptions.length;
        }
        if (el.attachmentVariantAddBtn) el.attachmentVariantAddBtn.disabled = !attachment || transformLocked;
        if (el.attachmentVariantImportBtn) {
          el.attachmentVariantImportBtn.disabled = !attachment || transformLocked || !legAssetOptions.length;
        }
        if (el.attachmentVariantDefaultBtn) {
          el.attachmentVariantDefaultBtn.disabled = !attachment || transformLocked || !variants.length;
        }
        if (el.attachmentVariantRemoveBtn) {
          el.attachmentVariantRemoveBtn.disabled = !attachment || transformLocked || variants.length <= 1;
        }
        if (el.attachmentImageKeySelect) {
          el.attachmentImageKeySelect.innerHTML = "";
          variants.forEach((image) => {
            const option = document.createElement("option");
            option.value = image;
            option.textContent = image;
            option.selected = image === (attachmentSwapKey?.attachmentImage || getAttachmentImageForFrame(context.owner));
            el.attachmentImageKeySelect.appendChild(option);
          });
          if (!variants.length) {
            const option = document.createElement("option");
            option.value = "";
            option.textContent = "无可用贴图";
            el.attachmentImageKeySelect.appendChild(option);
          }
          el.attachmentImageKeySelect.disabled = !attachment || isBindingMode() || !variants.length;
        }
        if (el.attachmentImageKeySetBtn) {
          el.attachmentImageKeySetBtn.disabled = !attachment || isBindingMode() || !variants.length;
        }
        if (el.attachmentImageKeyDeleteBtn) {
          el.attachmentImageKeyDeleteBtn.disabled = !attachment || isBindingMode() || !attachmentSwapKey;
        }
        scarfInputs.forEach((input) => {
          input.disabled = !attachment || transformLocked || attachment.image !== "head";
        });
        springInputs.forEach((input) => {
          input.disabled = !attachment || transformLocked || !["head", "body"].includes(attachment.image);
        });
        hemInputs.forEach((input) => {
          input.disabled = !attachment || transformLocked || attachment.image !== "body";
        });
        el.attachmentOffsetXInput.value = round(attachment?.offsetX || 0);
        el.attachmentOffsetYInput.value = round(attachment?.offsetY || 0);
        el.attachmentWidthInput.value = round(attachment?.width || 48);
        el.attachmentLengthScaleInput.value = round(attachment?.lengthScale || 1, 2);
        el.attachmentRotationInput.value = round(attachment?.rotationOffset || 0);
        el.attachmentAlphaInput.value = round(attachment?.alpha ?? 1, 2);
        el.attachmentLayerInput.value = round(attachment?.layer || 0);
        el.attachmentAnchorXInput.value = round(attachment?.anchorX ?? 0.5, 2);
        el.attachmentSegmentsInput.checked = Boolean(attachment?.segments);
        el.attachmentReverseInput.checked = Boolean(attachment?.reverse);
        el.attachmentScarfEnabledInput.checked = Boolean(attachment?.scarfEnabled);
        el.attachmentScarfSplitInput.value = round(attachment?.scarfSplit ?? 0.52, 2);
        el.attachmentScarfRootXInput.value = round(attachment?.scarfRootX ?? 0.52, 2);
        el.attachmentScarfRootYInput.value = round(attachment?.scarfRootY ?? 0.6, 2);
        el.attachmentScarfTipXInput.value = round(attachment?.scarfLength ?? 0.55, 2);
        el.attachmentScarfTipYInput.value = round(attachment?.scarfAngle ?? 154);
        el.attachmentScarfStiffnessInput.value = round(attachment?.scarfStiffness ?? 0.06, 2);
        el.attachmentScarfDampingInput.value = round(attachment?.scarfDamping ?? 0.84, 2);
        el.attachmentScarfGravityInput.value = round(attachment?.scarfGravity ?? 420);
        el.attachmentScarfWaveInput.value = round(attachment?.scarfWave ?? 1, 2);
        el.attachmentHemEnabledInput.checked = Boolean(attachment?.hemEnabled);
        el.attachmentHemXInput.value = round(attachment?.hemX ?? 0.5, 2);
        el.attachmentHemYInput.value = round(attachment?.hemY ?? 0.68, 2);
        el.attachmentHemLengthInput.value = round(attachment?.hemLength ?? 0.75, 2);
        el.attachmentHemAngleInput.value = round(attachment?.hemAngle ?? 90);
        const pieces = pieceNodes()
          .filter((item) => item.attachment)
          .sort((a, b) => {
            const layerDiff = (a.attachment?.layer || 0) - (b.attachment?.layer || 0);
            if (layerDiff) return layerDiff;
            return state.nodes.indexOf(a) - state.nodes.indexOf(b);
          });
        const selectedIndex = pieces.findIndex((item) => item.id === context.owner?.id);
        if (el.layerUpBtn) el.layerUpBtn.disabled = !attachment || transformLocked || selectedIndex >= pieces.length - 1;
        if (el.layerDownBtn) el.layerDownBtn.disabled = !attachment || transformLocked || selectedIndex <= 0;
      }

      function renderBindingPanel() {
        if (!el.weaponImageSelect) return;
        if ((!el.createBowRigBtn || !el.createArrowRigBtn || !el.createSlashFxRigBtn) && el.bindingPanel) {
          const row = document.createElement("div");
          row.className = "button-row";
          const bowButton = document.createElement("button");
          bowButton.id = "createBowRigBtn";
          bowButton.type = "button";
          bowButton.className = "primary";
          bowButton.textContent = "创建弓骨骼";
          row.appendChild(bowButton);
          const arrowButton = document.createElement("button");
          arrowButton.id = "createArrowRigBtn";
          arrowButton.type = "button";
          arrowButton.className = "primary";
          arrowButton.textContent = "创建箭矢骨骼";
          row.appendChild(arrowButton);
          const slashFxButton = document.createElement("button");
          slashFxButton.id = "createSlashFxRigBtn";
          slashFxButton.type = "button";
          slashFxButton.className = "primary";
          slashFxButton.textContent = `Create ${slashEffectContext().label} rig`;
          row.appendChild(slashFxButton);
          const anchor = el.bindingPanel.querySelector(".form-grid");
          if (anchor) {
            el.bindingPanel.insertBefore(row, anchor);
            el.createBowRigBtn = bowButton;
            el.createArrowRigBtn = arrowButton;
            el.createSlashFxRigBtn = slashFxButton;
            el.createBowRigBtn.addEventListener("click", createBowRigFromSelectedPiece);
            el.createArrowRigBtn.addEventListener("click", promptArrowRigImageFile);
            el.createSlashFxRigBtn.addEventListener("click", promptSlashFxRigImageFile);
          }
        }
        const weapon = selectedWeaponNode();
        const image = weapon?.attachment?.image || "newSword";
        el.weaponImageSelect.value = [...el.weaponImageSelect.options].some((option) => option.value === image)
          ? image
          : "newSword";
        const piece = selectedPieceNode();
        const transform = piece ? pieceTransform(piece) : null;
        const pieceLocked = isPieceTransformLocked(piece);
        renderSpineUnitBindingControls();
        if (el.createBowRigBtn) {
          el.createBowRigBtn.disabled = state.currentUnitType !== "archer" || !piece?.attachment?.image;
        }
        if (el.createArrowRigBtn) {
          el.createArrowRigBtn.disabled = state.currentUnitType !== "archer";
        }
        if (el.createSlashFxRigBtn) {
          el.createSlashFxRigBtn.disabled = !isSlashFxUnit();
        }
        if (el.cleanSelectedPieceImageBtn) {
          el.cleanSelectedPieceImageBtn.disabled = !piece?.attachment;
        }
        renderSlashFxContextLabels();
        [el.pieceXInput, el.pieceYInput, el.pieceScaleInput, el.pieceRotationInput].forEach((input) => {
          input.disabled = !piece || pieceLocked;
        });
        el.pieceXInput.value = round(transform?.x || 0);
        el.pieceYInput.value = round(transform?.y || 0);
        el.pieceScaleInput.value = round(transform?.scale || 1, 2);
        el.pieceRotationInput.value = round(transform?.rotation || 0);
      }

      function ensureEditorActionButtons() {
        const actionRow = el.saveActionBtn?.parentElement;
        if (actionRow && !el.deleteActionBtn) {
          const button = document.createElement("button");
          button.id = "deleteActionBtn";
          button.type = "button";
          button.className = "danger";
          button.textContent = "删除动作";
          actionRow.appendChild(button);
          actionRow.classList.add("three");
          el.deleteActionBtn = button;
        }
        const transport = el.playBtn?.parentElement;
        if (transport && !el.copyKeyframeBtn) {
          const button = document.createElement("button");
          button.id = "copyKeyframeBtn";
          button.type = "button";
          button.textContent = "复制关键帧";
          transport.appendChild(button);
          el.copyKeyframeBtn = button;
        }
        if (transport && !el.pasteKeyframeBtn) {
          const button = document.createElement("button");
          button.id = "pasteKeyframeBtn";
          button.type = "button";
          button.textContent = "粘贴关键帧";
          transport.appendChild(button);
          el.pasteKeyframeBtn = button;
        }
      }

      function ensureLayerOrderButtons() {
        const layerField = el.attachmentLayerInput?.parentElement;
        const layerGrid = layerField?.parentElement;
        if (layerField && layerGrid && !el.layerUpBtn && !el.layerDownBtn) {
          const wrapper = document.createElement("div");
          wrapper.className = "field full";
          wrapper.id = "layerOrderButtonsWrap";
          const label = document.createElement("label");
          label.textContent = "\u56fe\u5c42\u987a\u5e8f";
          const row = document.createElement("div");
          row.className = "button-row";
          row.style.marginTop = "0";
          const upButton = document.createElement("button");
          upButton.id = "layerUpBtn";
          upButton.type = "button";
          upButton.textContent = "\u4e0a\u79fb\u4e00\u5c42";
          const downButton = document.createElement("button");
          downButton.id = "layerDownBtn";
          downButton.type = "button";
          downButton.textContent = "\u4e0b\u79fb\u4e00\u5c42";
          row.appendChild(upButton);
          row.appendChild(downButton);
          wrapper.appendChild(label);
          wrapper.appendChild(row);
          layerGrid.insertBefore(wrapper, layerField.nextElementSibling);
          el.layerUpBtn = upButton;
          el.layerDownBtn = downButton;
        }
      }

      function moveSelectedPieceLayer(direction) {
        const piece = selectedPieceNode();
        if (!piece?.attachment) return;
        const pieces = pieceNodes()
          .filter((node) => node.attachment)
          .sort((a, b) => {
            const layerDiff = (a.attachment?.layer || 0) - (b.attachment?.layer || 0);
            if (layerDiff) return layerDiff;
            return state.nodes.indexOf(a) - state.nodes.indexOf(b);
          });
        const index = pieces.findIndex((node) => node.id === piece.id);
        if (index === -1) return;
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= pieces.length) return;
        const target = pieces[targetIndex];
        const currentLayer = Number(piece.attachment.layer) || 0;
        piece.attachment.layer = Number(target.attachment.layer) || 0;
        target.attachment.layer = currentLayer;
        renderAll();
      }

      function timelineRows() {
        return sortedNodes().flatMap((node) => {
          const nodeRow = { kind: "pose", node };
          if (!node.attachment) return [nodeRow];
          return [nodeRow, { kind: "attachment-image", node }];
        });
      }

      function renderTimeline() {
        const rows = timelineRows();
        const width = (state.duration + 1) * frameWidth;
        el.tracks.style.width = `${width}px`;
        el.tracks.style.height = `${(rows.length + 1) * rowHeight}px`;
        el.trackLabels.innerHTML = '<div class="track-label">Node / Frame</div>';
        rows.forEach((entry) => {
          const label = document.createElement("div");
          label.className = "track-label";
          label.textContent =
            entry.kind === "attachment-image"
              ? `${"  ".repeat((entry.node.depth || 0) + 1)}贴图替换`
              : `${"  ".repeat(entry.node.depth || 0)}${entry.node.name}`;
          el.trackLabels.appendChild(label);
        });

        el.tracks.innerHTML = "";
        const ruler = document.createElement("div");
        ruler.className = "frame-ruler";
        ruler.style.width = `${width}px`;
        el.tracks.appendChild(ruler);

        for (let frame = 0; frame <= state.duration; frame += 4) {
          const line = document.createElement("div");
          line.className = "frame-line";
          line.style.left = `${frame * frameWidth}px`;
          line.style.opacity = frame % 24 === 0 ? "1" : "0.45";
          ruler.appendChild(line);
          if (frame % 12 === 0) {
            const label = document.createElement("div");
            label.className = "frame-label";
            label.style.left = `${frame * frameWidth}px`;
            label.textContent = frame + 1;
            ruler.appendChild(label);
          }
        }

        rows.forEach((entry, index) => {
          const node = entry.node;
          const row = document.createElement("div");
          row.className = "track-row";
          row.style.width = `${width}px`;
          row.dataset.nodeId = node.id;
          row.dataset.kind = entry.kind;
          row.style.height = `${rowHeight}px`;
          row.addEventListener("pointerdown", (event) => {
            if (event.target !== row) return;
            const frame = frameFromPointer(event, el.tracksViewport);
            state.currentFrame = clampFrame(frame);
            state.selectedNodeId = node.id;
            state.selectedKey =
              entry.kind === "attachment-image" ? { nodeId: node.id, frame: state.currentFrame, channel: "attachmentImage" } : null;
            renderAll();
          });

          const keyframes =
            entry.kind === "attachment-image"
              ? attachmentImageKeys(node)
              : state.timelines[node.id] || [];
          keyframes.forEach((keyframe) => {
            const marker = document.createElement("div");
            marker.className =
              "key" +
              (state.selectedKey &&
              state.selectedKey.nodeId === node.id &&
              state.selectedKey.frame === keyframe.frame &&
              ((entry.kind === "attachment-image" && state.selectedKey.channel === "attachmentImage") ||
                (entry.kind !== "attachment-image" && state.selectedKey.channel !== "attachmentImage"))
                ? " active"
                : "");
            marker.style.left = `${keyframe.frame * frameWidth}px`;
            marker.title =
              entry.kind === "attachment-image"
                ? `${node.name} 贴图替换 @ Frame ${keyframe.frame + 1}: ${keyframe.attachmentImage}`
                : `${node.name} @ Frame ${keyframe.frame + 1}`;
            marker.addEventListener("pointerdown", (event) => {
              event.preventDefault();
              event.stopPropagation();
              state.selectedNodeId = node.id;
              state.selectedKey =
                entry.kind === "attachment-image"
                  ? { nodeId: node.id, frame: keyframe.frame, channel: "attachmentImage" }
                  : { nodeId: node.id, frame: keyframe.frame };
              if (entry.kind === "attachment-image") {
                state.currentFrame = keyframe.frame;
                renderAll();
                return;
              }
              drag = {
                type: "key",
                nodeId: node.id,
                startX: event.clientX,
                sourceFrame: keyframe.frame,
                keyMoveMode: event.shiftKey ? "all" : state.keyMoveMode,
                keyEntries: keyDragEntries(node.id, keyframe, event.shiftKey ? "all" : state.keyMoveMode),
              };
              marker.setPointerCapture(event.pointerId);
              renderAll();
            });
            row.appendChild(marker);
          });

          row.style.position = "absolute";
          row.style.top = `${(index + 1) * rowHeight}px`;
          el.tracks.appendChild(row);
        });

        const playhead = document.createElement("div");
        playhead.className = "playhead";
        playhead.style.left = `${state.currentFrame * frameWidth}px`;
        el.tracks.appendChild(playhead);
      }

      function renderTimeStatus() {
        const mouse = state.stagePointerWorld ? formatWorldPoint(state.stagePointerWorld) : "(out of stage)";
        el.timeStatus.textContent =
          `Frame ${Math.round(state.currentFrame) + 1} / ${state.duration + 1}, ` +
          `${state.fps} FPS, ${(state.currentFrame / state.fps).toFixed(2)} s, ` +
          `Origin ${formatWorldPoint({ x: 0, y: 0 })}, Mouse ${mouse}`;
      }

      function renderStatus() {
        const binding = isBindingMode();
        const bindingNodeModeActive = binding && state.bindingDragMode === "node";
        const bindingPieceModeActive = binding && state.bindingDragMode === "piece";
        const bindingBoneModeActive = binding && state.bindingDragMode === "bone";
        const bindingStretchModeActive = binding && state.bindingDragMode === "stretch";
        el.app.classList.toggle("binding-mode", binding);
        el.frameInput.max = state.duration + 1;
        el.frameInput.value = Math.round(state.currentFrame) + 1;
        el.fpsInput.value = state.fps;
        el.durationInput.value = state.duration + 1;
        renderTimeStatus();
        renderTimeStatus();
        el.playBtn.textContent = state.playing ? "暂停" : "播放";
        el.viewToggleBtn.textContent = state.renderMode === "texture" ? "骨骼视图" : "贴图视图";
        el.skeletonOverlayBtn.textContent = state.showSkeletonOverlay ? "隐藏骨架" : "显示骨架";
        el.skeletonOverlayBtn.classList.toggle("active", state.showSkeletonOverlay);
        if (el.specialAnchorToggleBtn) {
          el.specialAnchorToggleBtn.textContent = state.showSpecialAnchorBones ? "隐藏轮廓锚点" : "显示轮廓锚点";
          el.specialAnchorToggleBtn.classList.toggle("active", state.showSpecialAnchorBones);
        }
        el.nodeModeBtn.classList.toggle("active", state.editMode === "node");
        el.boneModeBtn.classList.toggle("active", state.editMode === "bone");
        el.stretchModeBtn.classList.toggle("active", state.editMode === "stretch");
        if (el.bindingNodeModeBtn) el.bindingNodeModeBtn.classList.toggle("active", bindingNodeModeActive);
        if (el.bindingPieceModeBtn) el.bindingPieceModeBtn.classList.toggle("active", bindingPieceModeActive);
        if (el.bindingBoneModeBtn) el.bindingBoneModeBtn.classList.toggle("active", bindingBoneModeActive);
        if (el.bindingStretchModeBtn) el.bindingStretchModeBtn.classList.toggle("active", bindingStretchModeActive);
        el.keySourcePrevBtn.classList.toggle("active", state.keyframeSource === "previous");
        el.keySourceNextBtn.classList.toggle("active", state.keyframeSource === "next");
        el.keySourceStartBtn.classList.toggle("active", state.keyframeSource === "start");
        el.keyMoveModeBtn.textContent = state.keyMoveMode === "all" ? "整帧移动" : "单个移动";
        el.keyMoveModeBtn.classList.toggle("active", state.keyMoveMode === "all");
        el.bindingModeBtn.textContent = binding ? "返回动画" : "绑定管理";
        el.bindingModeBtn.classList.toggle("active", binding);
        el.addBoneFromNodeBtn.classList.toggle("active", state.bindingBoneTool === "from-node");
        el.addFreeBoneBtn.classList.toggle("active", state.bindingBoneTool === "free");
        if (el.autoBindUnboundBonesBtn) {
          const piece = selectedPieceNode();
          const availableCount = binding && piece?.attachment?.fullSkin
            ? autoBindableBoneIdsForSelectedPiece(piece).length
            : 0;
          el.autoBindUnboundBonesBtn.disabled = !binding || !piece?.attachment?.fullSkin;
          el.autoBindUnboundBonesBtn.textContent = availableCount > 0
            ? `自动绑定未绑骨骼 (${availableCount})`
            : "自动绑定未绑骨骼";
        }
        el.keyframeBtn.disabled = binding || !selectedNode();
        el.keySourcePrevBtn.disabled = binding;
        el.keySourceNextBtn.disabled = binding;
        el.keySourceStartBtn.disabled = binding;
        if (el.copyKeyframeBtn) el.copyKeyframeBtn.disabled = binding || !selectedNode();
        if (el.pasteKeyframeBtn) el.pasteKeyframeBtn.disabled = binding || !state.keyframeClipboard;
        if (el.deleteActionBtn) el.deleteActionBtn.disabled = state.actions.length <= 1;
        renderTimeStatus();
      }

      function renderJsonPreview() {
        el.jsonPreview.value = JSON.stringify(projectData(), null, 2);
      }

      function projectData() {
        syncCurrentActionFromTimeline();
        return {
          format: "spine-node-timeline-editor",
          version: 1,
          name: state.name || "new_action",
          fps: state.fps,
          duration: state.duration,
          customImages: Object.keys(state.customImages || {}).length ? state.customImages : undefined,
          nodes: state.nodes,
          timelines: state.timelines,
          arrowVisibilityTracks: cloneArrowVisibilityTracks(state.arrowVisibilityTracks),
          arrowParentTracks: cloneArrowParentTracks(state.arrowParentTracks),
          slashFxVisibilityTracks: cloneSlashFxVisibilityTracks(state.slashFxVisibilityTracks),
          slashFxParentTracks: cloneSlashFxParentTracks(state.slashFxParentTracks),
          slashFxActionHiddenMap: cloneSlashFxActionHiddenMap(state.slashFxActionHiddenMap),
          selectedActionId: state.selectedActionId,
          actions: state.actions.map((action) => ({
            id: action.id,
            name: action.name,
            duration: action.duration,
            timelines: cloneTimelines(action.timelines),
            arrowVisibilityTracks: cloneArrowVisibilityTracks(action.arrowVisibilityTracks, action.duration),
            arrowParentTracks: cloneArrowParentTracks(action.arrowParentTracks, action.duration),
            slashFxVisibilityTracks: cloneSlashFxVisibilityTracks(action.slashFxVisibilityTracks, action.duration),
            slashFxParentTracks: cloneSlashFxParentTracks(action.slashFxParentTracks, action.duration),
            slashFxActionHiddenMap: cloneSlashFxActionHiddenMap(action.slashFxActionHiddenMap),
          })),
        };
      }

      function applyProjectData(data, options = {}) {
        if (!data || !Array.isArray(data.nodes) || typeof data.timelines !== "object") {
          throw new Error("JSON must contain nodes and timelines");
        }
        state.name = String(data.name || "new_action");
        state.fps = Math.max(1, Number(data.fps) || 24);
        state.duration = Math.max(0, Number.isFinite(Number(data.duration)) ? Number(data.duration) : 95);
        state.currentFrame = 0;
        state.selectedNodeId = data.nodes[0]?.id || null;
        state.selectedKey = null;
        state.selectedPieceNodeId = null;
        state.bindingBoneTool = null;
        state.pendingFreeBoneStart = null;
        state.pendingBoneParent = null;
        state.playing = false;
        dynamicScarves.clear();
        state.arrowVisibilityTracks = cloneArrowVisibilityTracks(data.arrowVisibilityTracks);
        state.arrowParentTracks = cloneArrowParentTracks(data.arrowParentTracks);
        state.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(data.slashFxVisibilityTracks);
        state.slashFxParentTracks = cloneSlashFxParentTracks(data.slashFxParentTracks);
        state.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(data.slashFxActionHiddenMap);
        restoreCustomImages(data.customImages, options.unitType || state.currentUnitType);
        state.nodes = data.nodes.map((node) => ({
          id: String(node.id || uid("node")),
          name: String(node.name || "node"),
          parentId: node.parentId || null,
          parentEndpoint: node.parentEndpoint === "start" ? "start" : "end",
          x: Number(node.x) || 0,
          y: Number(node.y) || 0,
          rotation: Number(node.rotation) || 0,
          length: Math.max(4, Number(node.length) || 80),
          scaleX: Math.max(0.05, Number(node.scaleX) || 1),
          scaleY: Math.max(0.05, Number(node.scaleY) || 1),
          color: /^#[0-9a-f]{6}$/i.test(node.color) ? node.color : "#35b6b4",
          visible: node.visible !== false,
          lockedTransform: node.lockedTransform === true,
          role: String(node.role || node.partId || ""),
          bowRig: normalizeBowRig(node.bowRig),
          bindPose: normalizeBindPose(node.bindPose || node),
          attachment: normalizeAttachment(node.attachment),
        }));
        migrateLegacyPieceParents();
        restoreLegAssetImages(options.unitType || state.currentUnitType);
        state.timelines = normalizeTimelineMap(data.timelines, state.duration);
        state.actions = normalizeActions(data.actions);
        if (!state.actions.length) state.actions = [createActionSnapshot(state.name || "idle")];
        migrateLegacySwordAttachments();
        hydrateBowRigSerializedKeys();
        state.selectedActionId =
          state.actions.find((action) => action.id === data.selectedActionId)?.id || state.actions[0]?.id || null;
        const activeAction = state.actions.find((action) => action.id === state.selectedActionId) || null;
        if (activeAction) {
          state.duration = Math.max(0, Number(activeAction.duration) || 0);
          state.timelines = cloneTimelines(activeAction.timelines);
          state.arrowVisibilityTracks = cloneArrowVisibilityTracks(activeAction.arrowVisibilityTracks);
          state.arrowParentTracks = cloneArrowParentTracks(activeAction.arrowParentTracks);
          state.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(activeAction.slashFxVisibilityTracks);
          state.slashFxParentTracks = cloneSlashFxParentTracks(activeAction.slashFxParentTracks);
          state.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(activeAction.slashFxActionHiddenMap);
          hydrateBowRigTimelineMap(state.timelines);
        }
      }

      function migrateLegacySwordAttachments() {
        const migrations = [];
        const additions = [];
        state.nodes.forEach((node) => {
          if (!isLegacySwordAttachmentOwner(node)) return;
          const newId = uniqueNodeId(`${node.id}-sword`);
          const swordAttachment = normalizeAttachment({
            ...node.attachment,
            skinBoneIds: [newId],
          });
          additions.push({
            id: newId,
            name: `sword_${migrations.length + 1}`,
            parentId: node.parentId || null,
            x: node.x,
            y: node.y,
            rotation: node.rotation,
            length: node.length,
            scaleX: node.scaleX,
            scaleY: node.scaleY,
            color: "#d8d2bd",
            role: "sword",
            bindPose: normalizeBindPose(node.bindPose || node),
            attachment: swordAttachment,
          });
          node.attachment = null;
          migrations.push({ sourceId: node.id, targetId: newId });
        });
        if (!migrations.length) return;
        state.nodes.push(...additions);
        migrations.forEach(({ sourceId, targetId }) => {
          state.timelines[targetId] = cloneTimelineKeys(state.timelines[sourceId]);
          state.actions.forEach((action) => {
            action.timelines[targetId] = cloneTimelineKeys(action.timelines[sourceId]);
          });
        });
      }

      function restoreLegAssetImages(unitType = state.currentUnitType) {
        state.nodes.forEach((node) => {
          const image = node.attachment?.image;
          if (image?.startsWith(legAssetPrefix)) registerLegAssetImage(image.slice(legAssetPrefix.length), unitType);
        });
      }

      function isLegacySwordAttachmentOwner(node) {
        const attachment = node?.attachment;
        if (!attachment) return false;
        const attachmentIsSword = attachment.image === "newSword" || attachment.restPart?.partId === "sword";
        if (!attachmentIsSword) return false;
        return node.role !== "sword" && !/sword|weapon|\u5200|\u5251|\u6b66\u5668/i.test(`${node.id} ${node.name}`);
      }

      function cloneTimelineKeys(keys) {
        return Array.isArray(keys) ? keys.map((keyframe) => ({ ...keyframe })) : [];
      }

      function hydrateBowRigTimelineMap(timelineMap) {
        if (!timelineMap || typeof timelineMap !== "object") return timelineMap;
        state.nodes
          .filter((node) => isBowStringControlNode(node))
          .forEach((node) => {
            const keys = timelineMap[node.id];
            if (!Array.isArray(keys) || !keys.length) return;
            timelineMap[node.id] = keys.map((keyframe) => {
              if (BowRigController.hasSerializedPose(keyframe)) return { ...keyframe };
              return BowRigController.snapshot(node, { ...node, ...keyframe }, keyframe.frame);
            });
          });
        return timelineMap;
      }

      function hydrateBowRigSerializedKeys() {
        hydrateBowRigTimelineMap(state.timelines);
        state.actions.forEach((action) => hydrateBowRigTimelineMap(action.timelines));
      }

      function snapshotAllBowRigsAtCurrentFrame() {
        if (isBindingMode()) return;
        state.nodes
          .filter((node) => isBowStringControlNode(node))
          .forEach((node) => {
            const pose = BowRigController.enrichPose(node, getLocalPose(node, state.currentFrame));
            upsertKeyframe(node, BowRigController.snapshot(node, pose, state.currentFrame));
          });
      }

      function normalizeActions(actions) {
        if (!Array.isArray(actions)) return [];
        return actions
          .map((action, index) => {
            if (!action || typeof action !== "object") return null;
            const duration = Math.max(
              0,
              Number.isFinite(Number(action.duration)) ? Number(action.duration) : state.duration,
            );
            return {
              id: String(action.id || uid("action")),
              name: String(action.name || `Action ${index + 1}`),
              duration,
              timelines: normalizeTimelineMap(action.timelines || {}, duration),
              arrowVisibilityTracks: cloneArrowVisibilityTracks(action.arrowVisibilityTracks, duration),
              arrowParentTracks: cloneArrowParentTracks(action.arrowParentTracks, duration),
              slashFxVisibilityTracks: cloneSlashFxVisibilityTracks(action.slashFxVisibilityTracks, duration),
              slashFxParentTracks: cloneSlashFxParentTracks(action.slashFxParentTracks, duration),
              slashFxActionHiddenMap: cloneSlashFxActionHiddenMap(action.slashFxActionHiddenMap),
            };
          })
          .filter(Boolean);
      }

      function normalizeTimelineMap(timelines, duration) {
        const result = {};
        if (!timelines || typeof timelines !== "object") return result;
        Object.entries(timelines).forEach(([nodeId, keys]) => {
          if (!Array.isArray(keys)) return;
          result[nodeId] = keys
            .map((item) => ({
              frame: clampFrameToDuration(item.frame, duration),
              x: Number(item.x) || 0,
              y: Number(item.y) || 0,
              rotation: Number(item.rotation) || 0,
              length: Math.max(4, Number(item.length) || 80),
              scaleX: Math.max(0.05, Number(item.scaleX) || 1),
              scaleY: Math.max(0.05, Number(item.scaleY) || 1),
              visible: item.visible !== false,
              ...(Number.isFinite(Number(item.bowGroupRotation))
                ? { bowGroupRotation: Number(item.bowGroupRotation) }
                : {}),
              ...(Number.isFinite(Number(item.bowAngle)) ? { bowAngle: Number(item.bowAngle) } : {}),
              ...(Number.isFinite(Number(item.bowUpperLength))
                ? { bowUpperLength: Math.max(4, Number(item.bowUpperLength)) }
                : {}),
              ...(Number.isFinite(Number(item.bowLowerLength))
                ? { bowLowerLength: Math.max(4, Number(item.bowLowerLength)) }
                : {}),
              ...(Number.isFinite(Number(item.bowControlBaseX))
                ? { bowControlBaseX: Number(item.bowControlBaseX) }
                : {}),
              ...(Number.isFinite(Number(item.bowControlBaseY))
                ? { bowControlBaseY: Number(item.bowControlBaseY) }
                : {}),
              ...(Number.isFinite(Number(item.bowPull)) ? { bowPull: Number(item.bowPull) } : {}),
              ...(typeof item.attachmentImage === "string" && item.attachmentImage.trim()
                ? { attachmentImage: String(item.attachmentImage).trim() }
                : {}),
            }))
            .sort((a, b) => a.frame - b.frame);
        });
        return result;
      }

      function clampFrameToDuration(frame, duration) {
        return Math.max(0, Math.min(Math.max(0, duration), Math.round(Number(frame) || 0)));
      }

      function normalizeAttachment(attachment) {
        if (!attachment || typeof attachment !== "object") return null;
        const normalizedImage = String(attachment.image || "");
        return {
          image: normalizedImage,
          imageVariants: attachmentImageVariants({
            image: normalizedImage,
            imageVariants: Array.isArray(attachment.imageVariants) ? attachment.imageVariants : [],
          }),
          chainTo: attachment.chainTo ? String(attachment.chainTo) : null,
          width: Math.max(1, Number(attachment.width) || 48),
          alpha: Number.isFinite(Number(attachment.alpha))
            ? Math.max(0, Math.min(1, Number(attachment.alpha)))
            : 1,
          layer: Number(attachment.layer) || 0,
          meshCols: Math.max(3, Math.round(Number(attachment.meshCols) || 4)),
          meshRows: Math.max(6, Math.round(Number(attachment.meshRows) || 12)),
          anchorX: Number.isFinite(Number(attachment.anchorX)) ? Number(attachment.anchorX) : 0.5,
          lengthScale: Math.max(0.1, Number(attachment.lengthScale) || 1),
          reverse: Boolean(attachment.reverse),
          segments: Boolean(attachment.segments),
          rotationOffset: Number(attachment.rotationOffset) || 0,
          offsetX: Number(attachment.offsetX) || 0,
          offsetY: Number(attachment.offsetY) || 0,
          lineColor: /^#[0-9a-f]{6}$/i.test(String(attachment.lineColor || "")) ? String(attachment.lineColor) : null,
          lower: normalizeSegmentAttachment(attachment.lower),
          fullSkin: Boolean(attachment.fullSkin),
          skinBoneIds: Array.isArray(attachment.skinBoneIds)
            ? attachment.skinBoneIds.map((id) => String(id))
            : [],
          restPart:
            attachment.restPart && typeof attachment.restPart === "object"
              ? {
                  partId: String(attachment.restPart.partId || ""),
                  x: Number(attachment.restPart.x) || 0,
                  y: Number(attachment.restPart.y) || 0,
                  scale: Math.max(0.001, Number(attachment.restPart.scale) || 1),
                  rotation: Number(attachment.restPart.rotation) || 0,
                  parentBoneId: attachment.restPart.parentBoneId ? String(attachment.restPart.parentBoneId) : null,
                  rigidParentType: ["piece", "bone"].includes(attachment.restPart.rigidParentType) ? attachment.restPart.rigidParentType : null,
                  rigidParentId: attachment.restPart.rigidParentId ? String(attachment.restPart.rigidParentId) : null,
                  anchorX: Number.isFinite(Number(attachment.restPart.anchorX))
                    ? Number(attachment.restPart.anchorX)
                    : 0.5,
                  anchorY: Number.isFinite(Number(attachment.restPart.anchorY))
                    ? Number(attachment.restPart.anchorY)
                    : 0.5,
                }
              : null,
          scarfEnabled:
            attachment.scarfEnabled === undefined
              ? String(attachment.image || "") === "head"
              : Boolean(attachment.scarfEnabled),
          scarfSplit: clampNumber(attachment.scarfSplit, 0.05, 0.95, 0.52),
          scarfRootX: clampNumber(attachment.scarfRootX, 0, 1, 0.52),
          scarfRootY: clampNumber(attachment.scarfRootY, 0, 1, 0.6),
          scarfLength: normalizeSpringLength(attachment),
          scarfAngle: normalizeSpringAngle(attachment),
          scarfStiffness: clampNumber(attachment.scarfStiffness, 0, 1, 0.06),
          scarfDamping: clampNumber(attachment.scarfDamping, 0, 0.99, 0.84),
          scarfGravity: Number.isFinite(Number(attachment.scarfGravity))
            ? Number(attachment.scarfGravity)
            : 420,
          scarfWave: Number.isFinite(Number(attachment.scarfWave))
            ? Math.max(0, Number(attachment.scarfWave))
            : 1,
          hemEnabled: Boolean(attachment.hemEnabled),
          hemX: clampNumber(attachment.hemX, 0, 1, 0.5),
          hemY: clampNumber(attachment.hemY, 0, 1, 0.68),
          hemLength: clampNumber(attachment.hemLength, 0.05, 2, 0.75),
          hemAngle: Number.isFinite(Number(attachment.hemAngle)) ? Number(attachment.hemAngle) : 90,
        };
      }

      function normalizeBowRig(bowRig) {
        if (!bowRig || typeof bowRig !== "object") return null;
        const groupRotation = Number.isFinite(Number(bowRig.groupRotation))
          ? Number(bowRig.groupRotation)
          : Number.isFinite(Number(bowRig.angle))
            ? Number(bowRig.angle)
            : null;
        return {
          type: String(bowRig.type || ""),
          centerId: bowRig.centerId ? String(bowRig.centerId) : null,
          upperId: bowRig.upperId ? String(bowRig.upperId) : null,
          lowerId: bowRig.lowerId ? String(bowRig.lowerId) : null,
          stringUpperId: bowRig.stringUpperId ? String(bowRig.stringUpperId) : null,
          stringLowerId: bowRig.stringLowerId ? String(bowRig.stringLowerId) : null,
          stringId: bowRig.stringId ? String(bowRig.stringId) : null,
          maxPull: Math.max(1, Number(bowRig.maxPull) || 60),
          bodyInfluence: Math.max(0, Number(bowRig.bodyInfluence) || 0.5),
          groupRotation,
          angle: groupRotation,
          upperLength: Math.max(4, Number(bowRig.upperLength) || 4),
          lowerLength: Math.max(4, Number(bowRig.lowerLength) || 4),
          controlBaseX: Number.isFinite(Number(bowRig.controlBaseX)) ? Number(bowRig.controlBaseX) : null,
          controlBaseY: Number.isFinite(Number(bowRig.controlBaseY)) ? Number(bowRig.controlBaseY) : null,
          pull: Number.isFinite(Number(bowRig.pull)) ? Number(bowRig.pull) : 0,
        };
      }

      class BowRigController {
        static hasSerializedPose(pose) {
          return [
            "bowGroupRotation",
            "bowAngle",
            "bowUpperLength",
            "bowLowerLength",
            "bowControlBaseX",
            "bowControlBaseY",
            "bowPull",
          ].some((key) => pose && Object.prototype.hasOwnProperty.call(pose, key));
        }

        static enrichPose(node, pose) {
          if (!isBowStringControlNode(node)) return pose;
          const rig = this.rigFromPose(node, pose);
          if (!rig) return pose;
          return {
            ...pose,
            bowPoseSerialized: this.hasSerializedPose(pose),
            bowGroupRotation: rig.groupRotation,
            bowAngle: rig.angle,
            bowUpperLength: rig.upperLength,
            bowLowerLength: rig.lowerLength,
            bowControlBaseX: rig.controlBaseX,
            bowControlBaseY: rig.controlBaseY,
            bowPull: rig.pull,
          };
        }

        static rigFromPose(node, pose) {
          if (!isBowStringControlNode(node)) return normalizeBowRig(node?.bowRig);
          const base = normalizeBowRig(node?.bowRig);
          if (!base) return null;
          const groupRotation =
            pose?.bowGroupRotation ??
            pose?.bowRig?.groupRotation ??
            pose?.bowAngle ??
            pose?.bowRig?.angle ??
            base.groupRotation ??
            base.angle;
          return normalizeBowRig({
            ...base,
            groupRotation,
            angle: groupRotation,
            upperLength: pose?.bowUpperLength ?? pose?.bowRig?.upperLength ?? base.upperLength,
            lowerLength: pose?.bowLowerLength ?? pose?.bowRig?.lowerLength ?? base.lowerLength,
            controlBaseX: pose?.bowControlBaseX ?? pose?.bowRig?.controlBaseX ?? base.controlBaseX,
            controlBaseY: pose?.bowControlBaseY ?? pose?.bowRig?.controlBaseY ?? base.controlBaseY,
            pull: pose?.bowPull ?? pose?.bowRig?.pull ?? base.pull,
          });
        }

        static snapshot(node, source, frame = state.currentFrame) {
          const snap = {
            frame,
            x: source.x,
            y: source.y,
            rotation: source.rotation,
            length: source.length,
            scaleX: source.scaleX,
            scaleY: source.scaleY,
            visible: source.visible !== false,
          };
          const rig = this.rigFromPose(node, source);
          if (!rig) return snap;
          return {
            ...snap,
            bowGroupRotation: rig.groupRotation,
            bowAngle: rig.angle,
            bowUpperLength: rig.upperLength,
            bowLowerLength: rig.lowerLength,
            bowControlBaseX: rig.controlBaseX,
            bowControlBaseY: rig.controlBaseY,
            bowPull: rig.pull,
          };
        }

        static interpolatePose(node, before, after, t, basePose) {
          if (!isBowStringControlNode(node)) return basePose;
          const from = this.enrichPose(node, before || {});
          const to = this.enrichPose(node, after || before || {});
          return {
            ...basePose,
            bowPoseSerialized: Boolean(from.bowPoseSerialized || to.bowPoseSerialized),
            bowGroupRotation: lerpAngle(
              Number(from.bowGroupRotation ?? from.bowAngle) || 0,
              Number(to.bowGroupRotation ?? to.bowAngle) || 0,
              t,
            ),
            bowAngle: lerpAngle(
              Number(from.bowGroupRotation ?? from.bowAngle) || 0,
              Number(to.bowGroupRotation ?? to.bowAngle) || 0,
              t,
            ),
            bowUpperLength: lerp(Number(from.bowUpperLength) || 4, Number(to.bowUpperLength) || 4, t),
            bowLowerLength: lerp(Number(from.bowLowerLength) || 4, Number(to.bowLowerLength) || 4, t),
            bowControlBaseX: lerp(Number(from.bowControlBaseX) || 0, Number(to.bowControlBaseX) || 0, t),
            bowControlBaseY: lerp(Number(from.bowControlBaseY) || 0, Number(to.bowControlBaseY) || 0, t),
            bowPull: lerp(Number(from.bowPull) || 0, Number(to.bowPull) || 0, t),
          };
        }

        static persistKeyframe(node) {
          if (isBindingMode() || !node) return;
          upsertKeyframe(node, this.snapshot(node, { ...node }));
        }
      }

      function normalizeSpringLength(attachment) {
        if (Number.isFinite(Number(attachment.scarfLength))) {
          return clampNumber(attachment.scarfLength, 0.05, 2, 0.55);
        }
        if (
          Number.isFinite(Number(attachment.scarfRootX)) &&
          Number.isFinite(Number(attachment.scarfRootY)) &&
          Number.isFinite(Number(attachment.scarfTipX)) &&
          Number.isFinite(Number(attachment.scarfTipY))
        ) {
          const dx = Number(attachment.scarfTipX) - Number(attachment.scarfRootX);
          const dy = Number(attachment.scarfTipY) - Number(attachment.scarfRootY);
          return clampNumber(Math.hypot(dx, dy), 0.05, 2, 0.55);
        }
        return 0.55;
      }

      function normalizeSpringAngle(attachment) {
        if (Number.isFinite(Number(attachment.scarfAngle))) return Number(attachment.scarfAngle);
        if (
          Number.isFinite(Number(attachment.scarfRootX)) &&
          Number.isFinite(Number(attachment.scarfRootY)) &&
          Number.isFinite(Number(attachment.scarfTipX)) &&
          Number.isFinite(Number(attachment.scarfTipY))
        ) {
          const dx = Number(attachment.scarfTipX) - Number(attachment.scarfRootX);
          const dy = Number(attachment.scarfTipY) - Number(attachment.scarfRootY);
          return (Math.atan2(dy, dx) * 180) / Math.PI;
        }
        return 154;
      }

      function normalizeSegmentAttachment(attachment) {
        if (!attachment || typeof attachment !== "object") return null;
        return {
          width: Math.max(1, Number(attachment.width) || 48),
          alpha: Number.isFinite(Number(attachment.alpha))
            ? Math.max(0, Math.min(1, Number(attachment.alpha)))
            : 1,
          anchorX: Number.isFinite(Number(attachment.anchorX)) ? Number(attachment.anchorX) : 0.5,
          rotationOffset: Number(attachment.rotationOffset) || 0,
          offsetX: Number(attachment.offsetX) || 0,
          offsetY: Number(attachment.offsetY) || 0,
        };
      }

      function normalizeBindPose(pose) {
        return {
          x: Number(pose?.x) || 0,
          y: Number(pose?.y) || 0,
          rotation: Number(pose?.rotation) || 0,
          length: Math.max(4, Number(pose?.length) || 80),
          scaleX: Math.max(0.05, Number(pose?.scaleX) || 1),
          scaleY: Math.max(0.05, Number(pose?.scaleY) || 1),
        };
      }

      function clampNumber(value, min, max, fallback) {
        const number = Number(value);
        if (!Number.isFinite(number)) return fallback;
        return Math.max(min, Math.min(max, number));
      }

      function round(value, places = 1) {
        const scale = 10 ** places;
        return Math.round(value * scale) / scale;
      }

      function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, (char) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
          })[char],
        );
      }

      function isDescendant(candidateId, ancestorId) {
        let current = state.nodes.find((node) => node.id === candidateId);
        while (current?.parentId) {
          if (current.parentId === ancestorId) return true;
          current = state.nodes.find((node) => node.id === current.parentId);
        }
        return false;
      }

      function reparentNodePreserveWorld(node, parentId) {
        if (!node) return;
        const nextParentId = parentId || null;
        const pose = worldPose(node);
        const parent = nextParentId ? state.nodes.find((item) => item.id === nextParentId) : null;
        const parentPose = parent ? worldPose(parent) : null;
        const local = parentPose
          ? localFromWorldByParentPose(parentPose, { x: pose.worldX, y: pose.worldY })
          : { x: pose.worldX, y: pose.worldY };
        node.parentId = nextParentId;
        node.parentEndpoint = "end";
        node.x = local.x;
        node.y = local.y;
        node.rotation = pose.worldRotation - (parentPose?.worldRotation || 0);
        node.scaleX = (pose.worldScaleX || 1) / (parentPose?.worldScaleX || 1);
        node.scaleY = (pose.worldScaleY || 1) / (parentPose?.worldScaleY || 1);
        if (isBindingMode()) {
          node.bindPose = normalizeBindPose(node);
          Object.assign(node, node.bindPose);
        } else {
          syncKeyAtCurrentFrame(node);
        }
      }

      function setBowRigParent(node, parentId) {
        const nodes = bowRigNodesForNode(node);
        if (!nodes?.center) return false;
        ensureBowRigPieceRestPart(nodes);
        reparentNodePreserveWorld(nodes.center, parentId);
        [nodes.upper, nodes.lower, nodes.stringUpper, nodes.stringLower, nodes.control].forEach((child) => {
          if (child?.parentId !== nodes.center.id) {
            reparentNodePreserveWorld(child, nodes.center.id);
          }
        });
        syncBowRigFromModel(nodes.control);
        return true;
      }

      function setNodePatch(patch, shouldRender = true) {
        const node = selectedNode();
        if (!node) return;
        if (patch && isTransformLockedNode(node)) {
          const filteredPatch = { ...patch };
          ["x", "y", "rotation", "length", "scaleX", "scaleY", "parentId"].forEach((key) => {
            delete filteredPatch[key];
          });
          if (!Object.keys(filteredPatch).length) return;
          patch = filteredPatch;
        }
        if (patch && Object.prototype.hasOwnProperty.call(patch, "rotation") && isBowRigNode(node)) {
          const nodes = bowRigNodesForNode(node);
          if (nodes?.control) {
            const model = ensureBowRigModel(nodes.control);
            if (model) {
              model.rig.groupRotation = Number(patch.rotation) || 0;
              model.rig.angle = model.rig.groupRotation;
              nodes.control.bowRig = normalizeBowRig(model.rig);
              syncBowRigFromModel(nodes.control);
              BowRigController.persistKeyframe(nodes.control);
              state.selectedKey = { nodeId: nodes.control.id, frame: state.currentFrame };
              const remainingPatch = { ...patch };
              delete remainingPatch.rotation;
              if (!Object.keys(remainingPatch).length) {
                if (shouldRender) renderAll();
                return;
              }
              patch = remainingPatch;
            }
          }
        }
        if (patch && Object.prototype.hasOwnProperty.call(patch, "parentId") && isBowRigNode(node)) {
          setBowRigParent(node, patch.parentId || null);
          const remainingPatch = { ...patch };
          delete remainingPatch.parentId;
          if (!Object.keys(remainingPatch).length) {
            if (shouldRender) renderAll();
            return;
          }
          patch = remainingPatch;
        }
        if (isBindingMode()) {
          const transformKeys = ["x", "y", "rotation", "length", "scaleX", "scaleY"];
          const transformPatch = {};
          const nodePatch = {};
          Object.entries(patch).forEach(([key, value]) => {
            if (transformKeys.includes(key)) transformPatch[key] = value;
            else nodePatch[key] = value;
          });
          Object.assign(node, nodePatch);
          if (Object.keys(transformPatch).length) {
            node.bindPose = normalizeBindPose({ ...getRestLocalPose(node), ...transformPatch });
            Object.assign(node, node.bindPose);
          }
        } else {
          Object.assign(node, patch);
          upsertKeyframe(node, snapshotNode(node));
          state.selectedKey = { nodeId: node.id, frame: state.currentFrame };
          snapshotAllBowRigsAtCurrentFrame();
        }
        if (shouldRender) renderAll();
      }

      function setAttachmentPatch(patch) {
        const { owner: node, lower } = attachmentEditContext();
        if (!node) return;
        if (isTransformLockedNode(node)) return;
        if (patch === null) {
          if (lower && node.attachment) node.attachment.lower = null;
          else node.attachment = null;
        } else {
          if (lower) {
            const sharedPatch = {};
            const lowerPatch = {};
            Object.entries(patch).forEach(([key, value]) => {
              if (["image", "imageVariants", "chainTo", "segments", "layer"].includes(key)) sharedPatch[key] = value;
              else if (
                ["width", "alpha", "anchorX", "rotationOffset", "offsetX", "offsetY"].includes(key)
              ) {
                lowerPatch[key] = value;
              }
            });
            node.attachment = normalizeAttachment({
              ...(node.attachment || createDefaultAttachment()),
              ...sharedPatch,
              lower: normalizeSegmentAttachment({
                ...(node.attachment?.lower || {
                  width: node.attachment?.width,
                  alpha: node.attachment?.alpha,
                  anchorX: node.attachment?.anchorX,
                  rotationOffset: node.attachment?.rotationOffset,
                  offsetX: node.attachment?.offsetX,
                  offsetY: node.attachment?.offsetY,
                }),
                ...lowerPatch,
              }),
            });
          } else {
            node.attachment = normalizeAttachment({
              ...(node.attachment || createDefaultAttachment()),
              ...patch,
            });
          }
        }
        dynamicScarves.clear();
        renderAll();
      }

      function setAttachmentImageVariants(nextVariants) {
        const node = attachmentEditNode();
        if (!node?.attachment) return;
        const normalized = attachmentImageVariants({
          image: node.attachment.image,
          imageVariants: nextVariants,
        });
        node.attachment = normalizeAttachment({
          ...node.attachment,
          imageVariants: normalized,
        });
        renderAll();
      }

      function addAttachmentVariant(image) {
        const node = attachmentEditNode();
        if (!node?.attachment || isTransformLockedNode(node)) return;
        const nextImage = String(image || "").trim();
        if (!nextImage) return;
        setAttachmentImageVariants([...attachmentImageVariants(node.attachment), nextImage]);
      }

      async function importAttachmentVariantFromLegAssetInput() {
        const node = attachmentEditNode();
        if (!node?.attachment || isTransformLockedNode(node)) return;
        const filename = String(el.attachmentLegAssetSelect?.value || "").trim();
        if (!filename) return;
        const imageKey = registerLegAssetImage(filename);
        addAttachmentVariant(imageKey);
      }

      async function importAttachmentVariantFromFile(file) {
        const node = attachmentEditNode();
        if (!node?.attachment || isTransformLockedNode(node) || !file) return;
        const image = await loadFileImage(file);
        const cleanName = normalizeLegAssetFilename(file.name);
        const customImageId = `${customImagePrefix}attachment-variant-${uid("image")}`;
        registerCustomImage(customImageId, file.name, `${legAssetPrefix}${cleanName}`, { image });
        addAttachmentVariant(customImageId);
      }

      function replacePieceImageReferences(piece, fromImage, toImage) {
        if (!piece?.attachment || !fromImage || !toImage) return;
        const nextVariants = [
          toImage,
          ...attachmentImageVariants(piece.attachment).map((image) => (image === fromImage ? toImage : image)),
        ].filter(Boolean);
        piece.attachment = normalizeAttachment({
          ...piece.attachment,
          image: piece.attachment.image === fromImage ? toImage : piece.attachment.image,
          imageVariants: [...new Set(nextVariants)],
        });
        attachmentImageKeys(piece).forEach((keyframe) => {
          if (keyframe.attachmentImage === fromImage) {
            keyframe.attachmentImage = toImage;
          }
        });
      }

      async function cleanupSelectedPieceImage() {
        if (!isBindingMode()) {
          toast("请先进入绑定管理。");
          return;
        }
        const piece = selectedPieceNode();
        if (!piece?.attachment) {
          toast("请先选择一个物块。");
          return;
        }
        const imageKey = getAttachmentImageForFrame(piece);
        const sourceImage = warriorImages[imageKey];
        if (!sourceImage?.complete) {
          toast("当前物块贴图还没加载完成。");
          return;
        }
        const processed = preprocessImportedImageData(imageToImageData(sourceImage), state.imageCleanup);
        if (!processed.components.length) {
          toast("清理后没有保留任何可见像素。");
          return;
        }
        const outputImage = await imageDataToImage(processed.imageData);
        const customImageId = `${customImagePrefix}piece-cleanup-${uid("image")}`;
        const baseName = String(piece.name || imageKey || "piece").trim().replace(/\s+/g, "_") || "piece";
        const sourceCustomImage = state.customImages?.[imageKey];
        registerCustomImage(
          customImageId,
          `${baseName}-clean.png`,
          imageDataToDataUrl(processed.imageData),
          {
            image: outputImage,
            cleanup: {
              sourceImageKey: imageKey,
              sourceSrc: sourceCustomImage?.src || "",
              options: state.imageCleanup,
            },
          },
        );
        replacePieceImageReferences(piece, imageKey, customImageId);
        renderAll();
        toast(`已清理当前物块贴图：${baseName}`);
      }

      function setAttachmentDefaultImage(image) {
        const node = attachmentEditNode();
        if (!node?.attachment || isTransformLockedNode(node)) return;
        const nextImage = String(image || "").trim();
        if (!nextImage) return;
        node.attachment = normalizeAttachment({
          ...node.attachment,
          image: nextImage,
          imageVariants: [nextImage, ...attachmentImageVariants(node.attachment)],
        });
        renderAll();
      }

      function removeAttachmentVariant(image) {
        const node = attachmentEditNode();
        if (!node?.attachment || isTransformLockedNode(node)) return;
        const nextImage = String(image || "").trim();
        const variants = attachmentImageVariants(node.attachment).filter((value) => value !== nextImage);
        if (!variants.length) return;
        const nextDefault = node.attachment.image === nextImage ? variants[0] : node.attachment.image;
        node.attachment = normalizeAttachment({
          ...node.attachment,
          image: nextDefault,
          imageVariants: variants,
        });
        const keys = state.timelines[node.id] || [];
        state.timelines[node.id] = keys.map((item) =>
          item.attachmentImage === nextImage ? { ...item, attachmentImage: nextDefault } : item,
        );
        renderAll();
      }

      function setAttachmentImageKeyAtCurrentFrame(image = el.attachmentImageKeySelect?.value) {
        const node = attachmentEditNode();
        if (!node?.attachment || isBindingMode()) return;
        const nextImage = String(image || "").trim();
        if (!nextImage) return;
        const variants = attachmentImageVariants(node.attachment);
        if (variants.length && !variants.includes(nextImage)) return;
        const keys = state.timelines[node.id] || [];
        const existing = keys.find((item) => item.frame === state.currentFrame);
        if (existing) existing.attachmentImage = nextImage;
        else keys.push({ ...sourceSnapshotNode(node), frame: state.currentFrame, attachmentImage: nextImage });
        keys.sort((a, b) => a.frame - b.frame);
        state.timelines[node.id] = keys;
        state.selectedKey = { nodeId: node.id, frame: state.currentFrame, channel: "attachmentImage" };
        renderAll();
      }

      function deleteAttachmentImageKeyAtCurrentFrame() {
        const node = attachmentEditNode();
        if (!node?.attachment) return;
        const keys = state.timelines[node.id] || [];
        let changed = false;
        state.timelines[node.id] = keys.flatMap((item) => {
          if (item.frame !== state.currentFrame || !item.attachmentImage) return [item];
          changed = true;
          const next = { ...item };
          delete next.attachmentImage;
          const hasPoseData =
            ["x", "y", "rotation", "length", "scaleX", "scaleY", "visible"].some((key) => key in next) ||
            BowRigController.hasSerializedPose(next);
          return hasPoseData ? [next] : [];
        });
        if (changed && state.selectedKey?.channel === "attachmentImage" && state.selectedKey?.nodeId === node.id) {
          state.selectedKey = null;
        }
        renderAll();
      }

      function createDefaultAttachment(image = "body") {
        return {
          image,
          imageVariants: image ? [image] : [],
          chainTo: null,
          width: image === "head" ? 56 : 48,
          alpha: 1,
          layer: 0,
          anchorX: 0.5,
          lengthScale: 1,
          reverse: false,
          segments: false,
          rotationOffset: 0,
          offsetX: 0,
          offsetY: 0,
          scarfEnabled: image === "head",
          scarfSplit: 0.52,
          scarfRootX: 0.52,
          scarfRootY: 0.6,
          scarfLength: 0.55,
          scarfAngle: 154,
          scarfStiffness: 0.06,
          scarfDamping: 0.84,
          scarfGravity: 420,
          scarfWave: 1,
          hemEnabled: false,
          hemX: 0.5,
          hemY: 0.68,
          hemLength: 0.75,
          hemAngle: 90,
        };
      }

      function syncKeyAtCurrentFrame(node) {
        if (isBindingMode()) return;
        const keys = state.timelines[node.id] || [];
        const existing = keys.find((item) => item.frame === state.currentFrame);
        if (existing) Object.assign(existing, snapshotNode(node));
      }

      function snapshotNode(node) {
        const override = poseOverrides.get(node.id);
        const source = override ? { ...node, ...override } : { ...node };
        if (!isBindingMode()) {
          source.visible = getLocalPose(node, state.currentFrame).visible !== false;
        }
        return BowRigController.snapshot(node, source, state.currentFrame);
      }

      function copyPoseAtFrame(source, frame = state.currentFrame) {
        const node = source?.id ? state.nodes.find((item) => item.id === source.id) || source : source;
        return BowRigController.snapshot(node, source, frame);
      }

      function visibilitySnapshotAtCurrentFrame(node, visible) {
        return {
          ...copyPoseAtFrame(getLocalPose(node, state.currentFrame), state.currentFrame),
          frame: state.currentFrame,
          visible,
        };
      }

      function sourceSnapshotNode(node) {
        const keys = [...(state.timelines[node.id] || [])].sort((a, b) => a.frame - b.frame);
        if (!keys.length) return snapshotNode(node);
        const start = keys.find((item) => item.frame === 0) || keys[0];
        const previous = [...keys].reverse().find((item) => item.frame < state.currentFrame) || start;
        const next = keys.find((item) => item.frame > state.currentFrame) || start;
        const source =
          state.keyframeSource === "next" ? next : state.keyframeSource === "start" ? start : previous;
        return copyPoseAtFrame({ ...node, ...source });
      }

      function addKeyframe(node = selectedNode()) {
        if (!node) return;
        upsertKeyframe(node, sourceSnapshotNode(node));
        snapshotAllBowRigsAtCurrentFrame();
        state.selectedKey = { nodeId: node.id, frame: state.currentFrame };
        toast(`Recorded ${node.name} at frame ${state.currentFrame + 1}`);
        renderAll();
      }

      function upsertKeyframe(node, snap = snapshotNode(node)) {
        const keys = state.timelines[node.id] || [];
        const existing = keys.find((item) => item.frame === state.currentFrame);
        if (existing) Object.assign(existing, snap);
        else keys.push(snap);
        keys.sort((a, b) => a.frame - b.frame);
        state.timelines[node.id] = keys;
      }

      function deleteSelectedKey() {
        if (!state.selectedKey) {
          const node = selectedNode();
          state.selectedKey = { nodeId: node.id, frame: state.currentFrame };
        }
        const keys = state.timelines[state.selectedKey.nodeId] || [];
        const next = keys.flatMap((item) => {
          if (item.frame !== state.selectedKey.frame) return [item];
          if (state.selectedKey.channel !== "attachmentImage") return [];
          if (!item.attachmentImage) return [item];
          const cloned = { ...item };
          delete cloned.attachmentImage;
          const hasPoseData =
            ["x", "y", "rotation", "length", "scaleX", "scaleY", "visible"].some((key) => key in cloned) ||
            BowRigController.hasSerializedPose(cloned);
          return hasPoseData ? [cloned] : [];
        });
        state.timelines[state.selectedKey.nodeId] = next;
        state.selectedKey = null;
        renderAll();
      }

      function deleteCurrentFrameKeys() {
        const frame = Math.round(state.currentFrame);
        let deleted = 0;
        Object.keys(state.timelines).forEach((nodeId) => {
          const keys = state.timelines[nodeId] || [];
          const next = keys.filter((item) => item.frame !== frame);
          deleted += keys.length - next.length;
          state.timelines[nodeId] = next;
        });
        state.selectedKey = null;
        renderAll();
        toast(deleted ? `Deleted ${deleted} keyframes at frame ${frame + 1}` : `No keyframes at frame ${frame + 1}`);
      }

      function setSelectedArrowVisibilityAtCurrentFrame(visible) {
        if (isBindingMode()) {
          toast("Arrow visibility can only be edited in animation mode.");
          return;
        }
        const piece = selectedArrowPiece();
        const nodes = arrowRigNodesForPiece(piece);
        if (!nodes.length) {
          toast("Create an arrow rig first.");
          return;
        }
        const track = normalizeArrowVisibilityTrack([
          ...(state.arrowVisibilityTracks?.[piece.id] || legacyArrowVisibilityTrackForPiece(piece)).filter(
            (item) => item.frame !== state.currentFrame,
          ),
          { frame: state.currentFrame, visible },
        ]);
        state.arrowVisibilityTracks[piece.id] = track;
        state.selectedNodeId = nodes[0].id;
        state.selectedPieceNodeId = piece?.id || null;
        state.selectedKey = null;
        renderAll();
        toast(`Arrow ${visible ? "shown" : "hidden"} at frame ${state.currentFrame + 1}`);
      }

      function setSelectedArrowParentAtCurrentFrame(parentId) {
        if (isBindingMode()) {
          toast("Arrow temp parent can only be edited in animation mode.");
          return;
        }
        const piece = selectedArrowPiece();
        const bone = arrowCarrierBoneForPiece(piece);
        if (!piece || !bone) {
          toast("Create an arrow rig first.");
          return;
        }
        if (parentId && parentId === bone.id) {
          toast("Arrow temp parent cannot bind to itself.");
          return;
        }
        const currentTrack = normalizeArrowParentTrack(state.arrowParentTracks?.[piece.id]);
        const previousParentId = arrowParentAtFrame(piece, state.currentFrame);
        const nextFrame = currentTrack.find((item) => item.frame > state.currentFrame)?.frame ?? Infinity;
        convertNodeKeysToParentContext(bone, previousParentId, parentId, state.currentFrame, nextFrame);
        state.arrowParentTracks[piece.id] = normalizeArrowParentTrack([
          ...currentTrack.filter((item) => item.frame !== state.currentFrame),
          { frame: state.currentFrame, parentId: parentId || null },
        ]);
        state.selectedNodeId = bone.id;
        state.selectedPieceNodeId = piece.id;
        state.selectedKey = { nodeId: bone.id, frame: state.currentFrame };
        renderAll();
        toast(
          parentId
            ? `Arrow temp parent bound at frame ${state.currentFrame + 1}`
            : `Arrow temp parent cleared at frame ${state.currentFrame + 1}`,
        );
      }

      function resetSelectedArrowVisibilityForCurrentAction() {
        if (isBindingMode()) {
          toast("Arrow visibility reset is only available in animation mode.");
          return;
        }
        const piece = selectedArrowPiece();
        const nodes = arrowRigNodesForPiece(piece);
        if (!piece || !nodes.length) {
          toast("Select an arrow rig first.");
          return;
        }
        state.arrowVisibilityTracks[piece.id] = normalizeArrowVisibilityTrack([{ frame: 0, visible: true }]);
        state.selectedNodeId = nodes[0].id;
        state.selectedPieceNodeId = piece.id;
        state.selectedKey = null;
        renderAll();
        toast("Reset arrow visibility for the current action.");
      }

      function setSelectedSlashFxVisibilityAtCurrentFrame(visible) {
        const fxContext = slashEffectContext();
        if (isBindingMode()) {
          toast(`${fxContext.label} visibility can only be edited in animation mode.`);
          return;
        }
        const piece = selectedSlashFxPiece();
        const nodes = slashFxRigNodesForPiece(piece);
        if (!nodes.length) {
          toast(`Create ${fxContext.label} first.`);
          return;
        }
        let nextTrack = [...(state.slashFxVisibilityTracks?.[piece.id] || []).filter((item) => item.frame !== state.currentFrame)];
        if (visible && state.currentFrame > 0) {
          const hasHiddenBefore = nextTrack.some((item) => item.frame < state.currentFrame && item.visible === false);
          if (!hasHiddenBefore) {
            let rewroteBaseline = false;
            nextTrack = nextTrack.map((item) => {
              if (item.frame === 0) {
                rewroteBaseline = true;
                return { frame: 0, visible: false };
              }
              return item;
            });
            if (!rewroteBaseline) {
              nextTrack.push({ frame: 0, visible: false });
            }
          }
        }
        state.slashFxVisibilityTracks[piece.id] = normalizeSlashFxVisibilityTrack([
          ...nextTrack,
          { frame: state.currentFrame, visible },
        ]);
        state.selectedNodeId = nodes[0].id;
        state.selectedPieceNodeId = piece?.id || null;
        state.selectedKey = null;
        renderAll();
        toast(`${fxContext.label} ${visible ? "shown" : "hidden"} at frame ${state.currentFrame + 1}`);
      }

      function resetSelectedSlashFxVisibilityForCurrentAction() {
        if (isBindingMode()) {
          toast("Slash FX visibility reset is only available in animation mode.");
          return;
        }
        const piece = selectedSlashFxPiece();
        const nodes = slashFxRigNodesForPiece(piece);
        if (!piece || !nodes.length) {
          toast("Select a slash FX rig first.");
          return;
        }
        state.slashFxVisibilityTracks[piece.id] = normalizeSlashFxVisibilityTrack([{ frame: 0, visible: false }]);
        delete state.slashFxActionHiddenMap[piece.id];
        state.selectedNodeId = nodes[0].id;
        state.selectedPieceNodeId = piece.id;
        state.selectedKey = null;
        renderAll();
        toast("Reset slash FX visibility for the current action.");
      }

      function toggleSelectedSlashFxHiddenForAction() {
        const fxContext = slashEffectContext();
        if (isBindingMode()) {
          toast(`${fxContext.label} action visibility can only be edited in animation mode.`);
          return;
        }
        const piece = selectedSlashFxPiece();
        const nodes = slashFxRigNodesForPiece(piece);
        if (!nodes.length || !piece) {
          toast(`Create ${fxContext.label} first.`);
          return;
        }
        const nextHidden = !isSlashFxHiddenForCurrentAction(piece);
        if (nextHidden) {
          state.slashFxActionHiddenMap[piece.id] = true;
        } else {
          delete state.slashFxActionHiddenMap[piece.id];
        }
        state.selectedNodeId = nodes[0].id;
        state.selectedPieceNodeId = piece.id;
        state.selectedKey = null;
        renderAll();
        toast(nextHidden ? `${fxContext.label} hidden for this action.` : `${fxContext.label} shown for this action.`);
      }

      function setSelectedSlashFxParentAtCurrentFrame(parentId) {
        const fxContext = slashEffectContext();
        if (isBindingMode()) {
          toast(`${fxContext.label} temp parent can only be edited in animation mode.`);
          return;
        }
        const piece = selectedSlashFxPiece();
        const bone = slashFxCarrierBoneForPiece(piece);
        if (!piece || !bone) {
          toast(`Create ${fxContext.label} first.`);
          return;
        }
        if (parentId && parentId === bone.id) {
          toast(`${fxContext.label} temp parent cannot bind to itself.`);
          return;
        }
        const currentTrack = normalizeSlashFxParentTrack(state.slashFxParentTracks?.[piece.id]);
        const previousParentId = slashFxParentAtFrame(piece, state.currentFrame);
        const nextFrame = currentTrack.find((item) => item.frame > state.currentFrame)?.frame ?? Infinity;
        convertNodeKeysToParentContext(bone, previousParentId, parentId, state.currentFrame, nextFrame);
        state.slashFxParentTracks[piece.id] = normalizeSlashFxParentTrack([
          ...currentTrack.filter((item) => item.frame !== state.currentFrame),
          { frame: state.currentFrame, parentId: parentId || null },
        ]);
        state.selectedNodeId = bone.id;
        state.selectedPieceNodeId = piece.id;
        state.selectedKey = { nodeId: bone.id, frame: state.currentFrame };
        renderAll();
        toast(
          parentId
            ? `${fxContext.label} temp parent bound at frame ${state.currentFrame + 1}`
            : `${fxContext.label} temp parent cleared at frame ${state.currentFrame + 1}`,
        );
      }

      function keyDragEntries(nodeId, keyframe, mode = state.keyMoveMode) {
        const sourceFrame = keyframe.frame;
        if (mode !== "all") return [{ nodeId, keyframe, sourceFrame }];
        return Object.entries(state.timelines).flatMap(([entryNodeId, keys]) =>
          (keys || [])
            .filter((item) => item.frame === sourceFrame)
            .map((item) => ({ nodeId: entryNodeId, keyframe: item, sourceFrame })),
        );
      }

      function selectedAction() {
        return state.actions.find((action) => action.id === state.selectedActionId) || state.actions[0] || null;
      }

      function syncCurrentActionFromTimeline() {
        if (actionAutosavePaused) return;
        const action = selectedAction();
        if (!action) return;
        action.duration = state.duration;
        action.timelines = cloneTimelines(state.timelines);
        action.arrowVisibilityTracks = cloneArrowVisibilityTracks(state.arrowVisibilityTracks, action.duration);
        action.arrowParentTracks = cloneArrowParentTracks(state.arrowParentTracks, action.duration);
        action.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(state.slashFxVisibilityTracks, action.duration);
        action.slashFxParentTracks = cloneSlashFxParentTracks(state.slashFxParentTracks, action.duration);
        action.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(state.slashFxActionHiddenMap);
      }

      function createActionSnapshot(name, id = uid("action")) {
        return {
          id,
          name: String(name || "new_action"),
          duration: state.duration,
          timelines: cloneTimelines(state.timelines),
          arrowVisibilityTracks: cloneArrowVisibilityTracks(state.arrowVisibilityTracks, state.duration),
          arrowParentTracks: cloneArrowParentTracks(state.arrowParentTracks, state.duration),
          slashFxVisibilityTracks: cloneSlashFxVisibilityTracks(state.slashFxVisibilityTracks, state.duration),
          slashFxParentTracks: cloneSlashFxParentTracks(state.slashFxParentTracks, state.duration),
          slashFxActionHiddenMap: cloneSlashFxActionHiddenMap(state.slashFxActionHiddenMap),
        };
      }

      function cloneTimelines(timelines) {
        return Object.fromEntries(
          Object.entries(timelines || {}).map(([nodeId, keys]) => [
            nodeId,
            Array.isArray(keys) ? keys.map((keyframe) => ({ ...keyframe })) : [],
          ]),
        );
      }

      function currentPoseTimelines() {
        const result = {};
        state.nodes.forEach((node) => {
          result[node.id] = [copyPoseAtFrame(getLocalPose(node), 0)];
        });
        return result;
      }

      function newAction() {
        const suggested = `Action ${state.actions.length + 1}`;
        const name = window.prompt("Enter action name", suggested);
        if (name === null) return;
        const action = {
          id: uid("action"),
          name: String(name || suggested),
          duration: state.duration,
          timelines: currentPoseTimelines(),
          arrowVisibilityTracks: cloneArrowVisibilityTracks(state.arrowVisibilityTracks, state.duration),
          arrowParentTracks: cloneArrowParentTracks(state.arrowParentTracks, state.duration),
          slashFxVisibilityTracks: cloneSlashFxVisibilityTracks(state.slashFxVisibilityTracks, state.duration),
          slashFxParentTracks: cloneSlashFxParentTracks(state.slashFxParentTracks, state.duration),
          slashFxActionHiddenMap: cloneSlashFxActionHiddenMap(state.slashFxActionHiddenMap),
        };
        state.actions.push(action);
        selectAction(action.id);
        toast(`Duplicated action: ${action.name}`);
      }

      async function saveCurrentAction() {
        let action = selectedAction();
        if (!action) {
          action = createActionSnapshot(el.actionNameInput.value || "new_action");
          state.actions.push(action);
          state.selectedActionId = action.id;
        }
        action.name = el.actionNameInput.value.trim() || action.name || "new_action";
        action.duration = state.duration;
        action.timelines = cloneTimelines(state.timelines);
        action.arrowVisibilityTracks = cloneArrowVisibilityTracks(state.arrowVisibilityTracks, action.duration);
        action.arrowParentTracks = cloneArrowParentTracks(state.arrowParentTracks, action.duration);
        action.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(state.slashFxVisibilityTracks, action.duration);
        action.slashFxParentTracks = cloneSlashFxParentTracks(state.slashFxParentTracks, action.duration);
        action.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(state.slashFxActionHiddenMap);
        renderAll();
        await saveProjectJsonFile({ suggestedPath: defaultProjectSavePath() });
      }

      function deleteSelectedAction() {
        if (state.actions.length <= 1) {
          toast("At least one action must remain");
          return;
        }
        syncCurrentActionFromTimeline();
        const index = state.actions.findIndex((item) => item.id === state.selectedActionId);
        if (index < 0) return;
        const [removed] = state.actions.splice(index, 1);
        const nextAction = state.actions[index] || state.actions[index - 1] || state.actions[0] || null;
        if (!nextAction) {
          renderAll();
          return;
        }
        state.selectedActionId = nextAction.id;
        state.duration = Math.max(0, Number(nextAction.duration) || 0);
        state.currentFrame = 0;
        state.selectedKey = null;
        state.playing = false;
        poseOverrides.clear();
        dynamicScarves.clear();
        state.timelines = cloneTimelines(nextAction.timelines);
        state.arrowVisibilityTracks = cloneArrowVisibilityTracks(nextAction.arrowVisibilityTracks);
        state.arrowParentTracks = cloneArrowParentTracks(nextAction.arrowParentTracks);
        state.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(nextAction.slashFxVisibilityTracks);
        state.slashFxParentTracks = cloneSlashFxParentTracks(nextAction.slashFxParentTracks);
        state.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(nextAction.slashFxActionHiddenMap);
        hydrateBowRigTimelineMap(state.timelines);
        syncCurrentActionFromTimeline();
        renderAll();
        toast(`Deleted action: ${removed?.name || ""}`);
      }

      function copyCurrentFrameKeyframes() {
        if (isBindingMode()) return;
        const sourceFrame = Math.round(state.selectedKey?.frame ?? state.currentFrame);
        state.keyframeClipboard = {
          frame: sourceFrame,
          poses: Object.fromEntries(
            state.nodes.map((node) => [node.id, copyPoseAtFrame(getLocalPose(node, sourceFrame), sourceFrame)]),
          ),
        };
        renderStatus();
        toast(`Copied frame ${sourceFrame + 1}`);
      }

      function pasteCopiedKeyframes() {
        if (isBindingMode()) return;
        if (!state.keyframeClipboard?.poses) {
          toast("No copied frame");
          return;
        }
        const targetFrame = Math.round(state.currentFrame);
        let pasted = 0;
        state.nodes.forEach((node) => {
          const pose = state.keyframeClipboard.poses[node.id];
          if (!pose) return;
          upsertKeyframe(node, { ...pose, frame: targetFrame });
          pasted += 1;
        });
        state.selectedKey = selectedNode() ? { nodeId: selectedNode().id, frame: targetFrame } : null;
        syncCurrentActionFromTimeline();
        renderAll();
        toast(`Pasted ${pasted} nodes to frame ${targetFrame + 1}`);
      }

      function selectAction(actionId) {
        const action = state.actions.find((item) => item.id === actionId);
        if (!action) return;
        syncCurrentActionFromTimeline();
        state.selectedActionId = action.id;
        state.duration = Math.max(0, Number(action.duration) || 0);
        state.currentFrame = 0;
        state.selectedKey = null;
        state.playing = false;
        poseOverrides.clear();
        dynamicScarves.clear();
        state.timelines = cloneTimelines(action.timelines);
        state.arrowVisibilityTracks = cloneArrowVisibilityTracks(action.arrowVisibilityTracks);
        state.arrowParentTracks = cloneArrowParentTracks(action.arrowParentTracks);
        state.slashFxVisibilityTracks = cloneSlashFxVisibilityTracks(action.slashFxVisibilityTracks);
        state.slashFxParentTracks = cloneSlashFxParentTracks(action.slashFxParentTracks);
        state.slashFxActionHiddenMap = cloneSlashFxActionHiddenMap(action.slashFxActionHiddenMap);
        hydrateBowRigTimelineMap(state.timelines);
        syncCurrentActionFromTimeline();
        renderAll();
        toast(`Switched to action: ${action.name}`);
      }

      function frameFromPointer(event, container) {
        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left + container.scrollLeft;
        return Math.round(x / frameWidth);
      }

      function stageScreenPoint(event) {
        const rect = el.stage.getBoundingClientRect();
        return {
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        };
      }

      function worldFromScreen(point) {
        const view = state.stageView || { zoom: 1, x: 0, y: 0 };
        return {
          x: (point.x - view.x) / view.zoom,
          y: (point.y - view.y) / view.zoom,
        };
      }

      function screenFromWorld(point) {
        const view = state.stageView || { zoom: 1, x: 0, y: 0 };
        return {
          x: point.x * view.zoom + view.x,
          y: point.y * view.zoom + view.y,
        };
      }

      function canvasPoint(event) {
        return worldFromScreen(stageScreenPoint(event));
      }

      function screenLengthToWorld(length) {
        return length / Math.max(0.01, state.stageView?.zoom || 1);
      }

      function formatWorldValue(value) {
        return `${round(Number(value) || 0, 1)} px`;
      }

      function formatWorldPoint(point) {
        if (!point) return "(-, -)";
        return `(${formatWorldValue(point.x)}, ${formatWorldValue(point.y)})`;
      }

      function formatStageViewOffset() {
        return `(${formatWorldValue(state.stageView?.x || 0)}, ${formatWorldValue(state.stageView?.y || 0)})`;
      }

      function updateStagePointerWorld(point) {
        state.stagePointerWorld = point ? { x: point.x, y: point.y } : null;
        renderStageWorldStatus();
        renderTimeStatus();
      }

      function clampStageZoom(zoom) {
        return Math.max(0.2, Math.min(8, zoom));
      }

      function zoomStageAtScreenPoint(screenPoint, nextZoom) {
        const before = worldFromScreen(screenPoint);
        const zoom = clampStageZoom(nextZoom);
        state.stageView.zoom = zoom;
        state.stageView.x = screenPoint.x - before.x * zoom;
        state.stageView.y = screenPoint.y - before.y * zoom;
      }

      function applyStageViewTransform() {
        const view = state.stageView || { zoom: 1, x: 0, y: 0 };
        ctx.translate(view.x, view.y);
        ctx.scale(view.zoom, view.zoom);
      }

      function renderStageWorldStatus() {
        if (!el.stageWorldStatus) return;
        const mouse = state.stagePointerWorld ? formatWorldPoint(state.stagePointerWorld) : "(out of stage)";
        el.stageWorldStatus.textContent = [
          `Origin: ${formatWorldPoint({ x: 0, y: 0 })}`,
          `Mouse: ${mouse}`,
          `View Zoom: ${round(state.stageView?.zoom || 1, 2)}x`,
          `View Offset: ${formatStageViewOffset()}`,
        ].join("\n");
      }

      function hitTest(point) {
        const jointRadius = screenLengthToWorld(12);
        const boneRadius = screenLengthToWorld(8);
        const bindingMode = isBindingMode();
        const bindingNodeMode = bindingMode && state.bindingDragMode === "node";
        const bindingPieceMode = bindingMode && state.bindingDragMode === "piece";
        const bindingBoneMode = bindingMode && state.bindingDragMode === "bone";
        const bindingStretchMode = bindingMode && state.bindingDragMode === "stretch";
        if (bindingStretchMode) return hitTestStretch(point);
        if (state.editMode === "stretch") return hitTestStretch(point);
        if (bindingPieceMode) {
          const selectedPieceHit = hitTestSelectedPiece(point);
          if (selectedPieceHit) return selectedPieceHit;
          return null;
        }
        const allowJointHits = !bindingMode || bindingNodeMode;
        const allowBoneHits = !bindingMode || bindingBoneMode;
        if (allowJointHits || allowBoneHits) {
          const nodes = sortedNodes().reverse();
          for (const node of nodes) {
            if (!isCanvasVisibleNode(node)) continue;
            const pose = worldPose(node);
            const end = endPoint(pose);
            const boneLength = distance({ x: pose.worldX, y: pose.worldY }, end);
            const effectiveJointRadius = bindingMode
              ? Math.min(jointRadius, Math.max(screenLengthToWorld(4), boneLength * 0.35))
              : jointRadius;
            if (allowJointHits && distance(point, end) <= effectiveJointRadius) {
              const childAtJoint = firstChildOf(node.id);
              if (childAtJoint) {
                return { type: "origin", node: childAtJoint, jointId: endJointId(node) };
              }
              return { type: "end", node, jointId: endJointId(node) };
            }
            if (allowJointHits && distance(point, { x: pose.worldX, y: pose.worldY }) <= effectiveJointRadius) {
              return { type: "origin", node, jointId: startJointId(node) };
            }
            if (allowBoneHits && pointSegmentDistance(point, { x: pose.worldX, y: pose.worldY }, end) <= boneRadius) {
              return { type: "bone", node };
            }
          }
        }
        if (bindingMode && !bindingBoneMode) return null;
        return null;
      }

      function hitTestSelectedPiece(point) {
        const handleRadius = screenLengthToWorld(12);
        const piece = selectedPieceNode();
        if (!piece || !isNodeVisibleAtFrame(piece)) return null;
        const handles = pieceHandlePoints(piece);
        if (distance(point, handles.rotate) <= handleRadius) return { type: "piece-rotate", node: piece };
        for (const corner of handles.corners) {
          if (distance(point, corner) <= handleRadius) return { type: "piece-scale", node: piece };
        }
        const corners = pieceCorners(piece);
        if (corners && pointInPolygon(point, corners)) {
          return proxyHitForArrowPieceBody(piece) || proxyHitForSlashFxPieceBody(piece) || { type: "piece", node: piece };
        }
        return null;
      }

      function hitTestPiece(point) {
        const pieces = pieceNodes()
          .filter((piece) => isNodeVisibleAtFrame(piece))
          .slice()
          .sort((a, b) => (b.attachment?.layer || 0) - (a.attachment?.layer || 0));
        for (const piece of pieces) {
          const corners = pieceCorners(piece);
          if (corners && pointInPolygon(point, corners)) {
            return proxyHitForArrowPieceBody(piece) || proxyHitForSlashFxPieceBody(piece) || { type: "piece", node: piece };
          }
        }
        return null;
      }

      function pointInPolygon(point, polygon) {
        let inside = false;
        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
          const a = polygon[i];
          const b = polygon[j];
          const intersects =
            a.y > point.y !== b.y > point.y &&
            point.x < ((b.x - a.x) * (point.y - a.y)) / Math.max(0.0001, b.y - a.y) + a.x;
          if (intersects) inside = !inside;
        }
        return inside;
      }

      function hitTestStretch(point) {
        const active = selectedNode();
        if (active) {
          const activeHit = hitTestStretchNode(point, active);
          if (activeHit) return activeHit;
        }
        const nodes = sortedNodes().reverse();
        for (const node of nodes) {
          if (node.id === active?.id) continue;
          const hit = hitTestStretchNode(point, node);
          if (hit) return hit;
        }
        return null;
      }

      function hitTestStretchNode(point, node) {
        const handleRadius = screenLengthToWorld(14);
        if (!isCanvasVisibleNode(node)) return null;
        const pose = worldPose(node);
        const end = endPoint(pose);
        if (distance(point, end) <= handleRadius) {
          return { type: "stretch-end", node, jointId: endJointId(node) };
        }
        if (distance(point, { x: pose.worldX, y: pose.worldY }) <= handleRadius) {
          return { type: "stretch-origin", node, jointId: startJointId(node) };
        }
        return null;
      }

      function firstChildOf(parentId) {
        return (
          sortedNodes().find(
            (node) =>
              effectiveParentIdForNode(node) === parentId &&
              node.parentEndpoint !== "start" &&
              participatesInGenericJointSolver(node) &&
              isCanvasVisibleNode(node),
          ) || null
        );
      }

      function startJointId(node, seen = new Set()) {
        if (seen.has(node.id)) return `base:${node.id}`;
        seen.add(node.id);
        const effectiveParentId = effectiveParentIdForNode(node);
        if (!effectiveParentId) return `base:${node.id}`;
        if (node.parentEndpoint === "start") {
          const parent = state.nodes.find((item) => item.id === effectiveParentId);
          if (parent) return startJointId(parent, seen);
        }
        return endJointId({ id: effectiveParentId });
      }

      function endJointId(node) {
        return `end:${node.id}`;
      }

      function distance(a, b) {
        return Math.hypot(a.x - b.x, a.y - b.y);
      }

      function pointSegmentDistance(point, a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lengthSquared = dx * dx + dy * dy;
        if (lengthSquared === 0) return distance(point, a);
        const t = Math.max(
          0,
          Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared),
        );
        return distance(point, { x: a.x + dx * t, y: a.y + dy * t });
      }

      function localFromWorld(node, world) {
        const effectiveParentId = effectiveParentIdForNode(node);
        if (!effectiveParentId) return world;
        const parent = state.nodes.find((item) => item.id === effectiveParentId);
        if (!parent) return world;
        const p = worldPose(parent);
        const anchor = boneParentAnchor(node, p);
        const dx = world.x - anchor.x;
        const dy = world.y - anchor.y;
        const rad = (-p.worldRotation * Math.PI) / 180;
        return {
          x: (dx * Math.cos(rad) - dy * Math.sin(rad)) / p.worldScaleX,
          y: (dx * Math.sin(rad) + dy * Math.cos(rad)) / p.worldScaleY,
        };
      }

      function captureWorldPoses() {
        return Object.fromEntries(
          state.nodes.map((node) => {
            const pose = worldPose(node);
            const end = endPoint(pose);
            return [
              node.id,
              {
                origin: { x: pose.worldX, y: pose.worldY },
                end: { x: end.x, y: end.y },
              },
            ];
          }),
        );
      }

      function solveGenericJointDrag(jointId, targetWorld) {
        const positions = captureJointPositions();
        positions[jointId] = { x: targetWorld.x, y: targetWorld.y };
        const edges = state.nodes.filter((node) => participatesInGenericJointSolver(node)).map((node) => ({
          node,
          startId: startJointId(node),
          endId: endJointId(node),
          length: node.length,
        }));

        for (let pass = 0; pass < 18; pass += 1) {
          edges.forEach((edge) => {
            const start = positions[edge.startId];
            const end = positions[edge.endId];
            if (!start || !end) return;
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const currentLength = Math.hypot(dx, dy);
            if (currentLength <= 0.001) return;
            const diff = (currentLength - edge.length) / currentLength;
            const offset = { x: dx * diff, y: dy * diff };
            const startPinned = edge.startId === jointId;
            const endPinned = edge.endId === jointId;
            if (startPinned && !endPinned) {
              end.x -= offset.x;
              end.y -= offset.y;
            } else if (!startPinned && endPinned) {
              start.x += offset.x;
              start.y += offset.y;
            } else if (!startPinned && !endPinned) {
              start.x += offset.x * 0.5;
              start.y += offset.y * 0.5;
              end.x -= offset.x * 0.5;
              end.y -= offset.y * 0.5;
            }
          });
          positions[jointId] = { x: targetWorld.x, y: targetWorld.y };
        }

        applySolvedJointPositions(positions);
      }

      function captureJointPositions() {
        const positions = {};
        sortedNodes().forEach((node) => {
          if (!participatesInGenericJointSolver(node)) return;
          const pose = worldPose(node);
          positions[startJointId(node)] = { x: pose.worldX, y: pose.worldY };
          positions[endJointId(node)] = endPoint(pose);
        });
        return positions;
      }

      function applySolvedJointPositions(positions) {
        sortedNodeRefs().forEach((node) => {
          if (!participatesInGenericJointSolver(node)) return;
          const start = positions[startJointId(node)];
          const end = positions[endJointId(node)];
          if (!start || !end) return;
          if (!node.parentId) {
            node.x = start.x;
            node.y = start.y;
          } else if (isBindingMode()) {
            const local = localFromWorld(node, start);
            node.x = local.x;
            node.y = local.y;
          } else {
            node.x = 0;
            node.y = 0;
          }
          const parentRotation = node.parentId
            ? worldPose(state.nodes.find((item) => item.id === node.parentId)).worldRotation
            : 0;
          node.rotation = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI - parentRotation;
          poseOverrides.set(node.id, {
            x: node.x,
            y: node.y,
            rotation: node.rotation,
            length: node.length,
            scaleX: node.scaleX,
            scaleY: node.scaleY,
          });
          syncKeyAtCurrentFrame(node);
          drag?.touched?.add(node.id);
        });
      }

      function moveBoneRigid(node, deltaWorld, startWorldOrigin) {
        const targetOrigin = {
          x: startWorldOrigin.x + deltaWorld.x,
          y: startWorldOrigin.y + deltaWorld.y,
        };
        const local = localFromWorld(node, targetOrigin);
        node.x = local.x;
        node.y = local.y;
        poseOverrides.set(node.id, {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        });
        syncKeyAtCurrentFrame(node);
        drag?.touched?.add(node.id);
      }

      function rotateBoneEndpointPreserveLength(node, startWorld, targetWorld) {
        if (!node || !startWorld || !targetWorld) return;
        const parent = node.parentId ? state.nodes.find((item) => item.id === node.parentId) : null;
        const parentPose = parent ? worldPose(parent) : null;
        const parentRotation = parentPose?.worldRotation || 0;
        const dx = targetWorld.x - startWorld.x;
        const dy = targetWorld.y - startWorld.y;
        if (Math.hypot(dx, dy) <= 0.001) return;
        node.rotation = (Math.atan2(dy, dx) * 180) / Math.PI - parentRotation;
        poseOverrides.set(node.id, {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        });
        syncKeyAtCurrentFrame(node);
        drag?.touched?.add(node.id);
      }

      function handleBindingJointDrag(node, dragType, point) {
        if (!isBindingMode() || !node || node.parentId) return false;
        if (dragType === "origin") {
          moveBoneRigid(
            node,
            { x: point.x - drag.start.x, y: point.y - drag.start.y },
            drag.startWorldOrigin,
          );
          return true;
        }
        if (dragType === "end") {
          rotateBoneEndpointPreserveLength(node, drag.startWorldOrigin, point);
          return true;
        }
        return false;
      }

      function detachBoneFromParentPreserveWorld(node) {
        if (!node?.parentId) return;
        const pose = worldPose(node);
        node.parentId = null;
        node.parentEndpoint = "end";
        node.x = pose.worldX;
        node.y = pose.worldY;
        node.rotation = pose.worldRotation;
        node.scaleX = pose.worldScaleX;
        node.scaleY = pose.worldScaleY;
        node.bindPose = normalizeBindPose(node);
        poseOverrides.set(node.id, {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        });
      }

      function movePieceByDrag(piece, delta) {
        if (!piece?.attachment || !drag?.startPieceTransform) return;
        setPieceTransformPatch(
          {
            x: drag.startPieceTransform.x + delta.x,
            y: drag.startPieceTransform.y + delta.y,
          },
          false,
        );
      }

      function scalePieceByDrag(piece, point) {
        if (!piece?.attachment || !drag?.startPieceTransform || !drag.startPieceCenter) return;
        const nextDistance = Math.max(1, distance(point, drag.startPieceCenter));
        const nextScale = Math.max(0.01, drag.startPieceTransform.scale * (nextDistance / drag.startPieceDistance));
        setPieceTransformPatch({ scale: nextScale }, false);
      }

      function rotatePieceByDrag(piece, point) {
        if (!piece?.attachment || !drag?.startPieceTransform || !drag.startPieceCenter) return;
        const nextAngle = (Math.atan2(point.y - drag.startPieceCenter.y, point.x - drag.startPieceCenter.x) * 180) / Math.PI;
        setPieceTransformPatch(
          { rotation: drag.startPieceTransform.rotation + nextAngle - drag.startPieceAngle },
          false,
        );
      }

      function stretchBoneEndpoint(node, movingType, targetWorld) {
        const start = movingType === "stretch-origin" ? targetWorld : drag.startWorldOrigin;
        const end = movingType === "stretch-end" ? targetWorld : drag.startWorldEnd;
        const parent = node.parentId ? state.nodes.find((item) => item.id === node.parentId) : null;
        const parentPose = parent ? worldPose(parent) : null;
        const parentRotation = parentPose?.worldRotation || 0;
        const parentScaleX = Math.abs(parentPose?.worldScaleX || 1);
        const nodeScaleX = Math.abs(node.scaleX || 1);
        const localStart = localFromWorld(node, start);
        const worldLength = distance(start, end);
        node.x = localStart.x;
        node.y = localStart.y;
        node.rotation = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI - parentRotation;
        node.length = Math.max(4, worldLength / Math.max(0.001, parentScaleX * nodeScaleX));
        poseOverrides.set(node.id, {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        });
        syncKeyAtCurrentFrame(node);
        drag?.touched?.add(node.id);
      }

      function toast(message) {
        el.toast.textContent = message;
        el.toast.classList.add("show");
        window.clearTimeout(toast.timer);
        toast.timer = window.setTimeout(() => el.toast.classList.remove("show"), 1700);
      }

      function downloadJson() {
        const blob = new Blob([JSON.stringify(projectData(), null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "spine-node-animation.json";
        anchor.click();
        URL.revokeObjectURL(url);
      }

      function sanitizeProjectFileSegment(value, fallback = "spine-project") {
        const clean = String(value || "")
          .trim()
          .replace(/[\\/:*?"<>|]+/g, "-")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^\.+|\.+$/g, "");
        return clean || fallback;
      }

      function defaultProjectSavePath() {
        const action = selectedAction();
        const baseName = sanitizeProjectFileSegment(action?.name || state.name || "spine-project");
        const config = getSpineUnitConfig(state.currentUnitType);
        return config.projectUrl || `src/faxian/leg/${baseName}.json`;
      }

      function defaultProjectSaveFilename(suggestedPath = defaultProjectSavePath()) {
        const normalized = String(suggestedPath || defaultProjectSavePath()).replaceAll("\\", "/");
        const filename = normalized.split("/").pop() || "spine-project.json";
        return filename.endsWith(".json") ? filename : `${filename}.json`;
      }

      function promptProjectSavePath(suggestedPath = defaultProjectSavePath()) {
        const input = window.prompt("Save as path (.json, inside workspace)", suggestedPath);
        if (input === null) return null;
        const trimmed = String(input).trim().replaceAll("\\", "/");
        if (!trimmed) {
          toast("Save cancelled");
          return null;
        }
        return trimmed.endsWith(".json") ? trimmed : `${trimmed}.json`;
      }

      async function pickProjectSaveTarget(options = {}) {
        const suggestedPath = options.suggestedPath || defaultProjectSavePath();
        if (typeof window.showSaveFilePicker === "function") {
          try {
            const handle = await window.showSaveFilePicker({
              suggestedName: defaultProjectSaveFilename(suggestedPath),
              types: [
                {
                  description: "JSON Files",
                  accept: {
                    "application/json": [".json"],
                  },
                },
              ],
            });
            return { kind: "file-handle", handle };
          } catch (error) {
            if (error?.name === "AbortError") {
              toast("Save cancelled");
              return null;
            }
            throw error;
          }
        }
        const targetPath = promptProjectSavePath(suggestedPath);
        if (!targetPath) return null;
        return { kind: "workspace-path", path: targetPath };
      }

      async function saveProjectJsonFile(options = {}) {
        try {
          const data = projectData();
          const target = await pickProjectSaveTarget(options);
          if (!target) return;
          if (target.kind === "file-handle") {
            const writable = await target.handle.createWritable();
            await writable.write(`${JSON.stringify(data, null, 2)}\n`);
            await writable.close();
            renderJsonPreview();
            toast(`Saved to ${target.handle.name || "JSON file"}`);
            return;
          }
          const response = await fetch("/api/spine-editor/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              path: target.path,
              data,
            }),
          });
          const result = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(result.error || "Save failed");
          renderJsonPreview();
          toast(`Saved to ${result.path || "JSON file"}`);
        } catch (error) {
          toast(error.message || "Saving JSON failed");
        }
      }

      function resetProject() {
        state.name = "default";
        state.fps = 24;
        state.duration = 95;
        state.currentFrame = 0;
        state.selectedNodeId = "root";
        state.selectedKey = null;
        state.selectedPieceNodeId = null;
        state.bindingBoneTool = null;
        state.pendingFreeBoneStart = null;
        state.customImages = {};
        state.arrowVisibilityTracks = {};
        state.arrowParentTracks = {};
        state.slashFxVisibilityTracks = {};
        state.slashFxParentTracks = {};
        state.slashFxActionHiddenMap = {};
        state.playing = false;
        state.nodes = [
          {
            id: "root",
            name: "root",
            parentId: null,
            x: 420,
            y: 330,
            rotation: -90,
            length: 90,
            scaleX: 1,
            scaleY: 1,
            color: "#35b6b4",
            bindPose: { x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
          },
        ];
        state.timelines = { root: [key("root", 0)] };
        state.actions = [createActionSnapshot("default")];
        state.selectedActionId = state.actions[0].id;
        renderAll();
      }

      function applyIdleAnimation() {
        state.duration = 47;
        state.currentFrame = 0;
        state.selectedKey = null;
        state.nodes.forEach((node) => {
          state.timelines[node.id] = buildIdleTimelineForNode(node, state.duration);
        });
        const action = selectedAction();
        if (action) {
          action.name = el.actionNameInput.value.trim() || action.name || "idle";
          action.duration = state.duration;
          action.timelines = cloneTimelines(state.timelines);
        }
        renderAll();
        toast("Generated a 48-frame idle loop.");
      }

      function buildIdleTimelineForNode(node, duration = 47) {
        const loopLength = duration + 1;
        const frames = [0, 0.25, 0.5, 0.75].map((ratio) =>
          Math.max(0, Math.min(duration, Math.round(loopLength * ratio))),
        );
        const base = {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        };
        return frames.map((frame, index) => idlePoseAtFrame(node, base, frame, index));
      }

      function idlePoseAtFrame(node, base, frame, index) {
        const breath = [0, 1, 0, -0.65][index] || 0;
        const sway = [0, 0.55, 0, -0.55][index] || 0;
        const role = idleRole(node);
        const pose = { frame, ...base };
        if (!node.parentId) {
          pose.y = base.y - breath * 2.5;
          pose.rotation = base.rotation + sway * 0.35;
        }
        if (role === "head") {
          pose.y = base.y - breath * 0.8;
          pose.rotation = base.rotation - sway * 0.9;
        } else if (role === "torso") {
          pose.rotation = base.rotation + sway * 1.2;
          pose.length = Math.max(4, base.length * (1 - breath * 0.012));
        } else if (role === "rightArm") {
          pose.rotation = base.rotation - breath * 1.8 + sway * 0.7;
          pose.length = Math.max(4, base.length * (1 + breath * 0.004));
        } else if (role === "leftArm") {
          pose.rotation = base.rotation + breath * 1.5 - sway * 0.6;
          pose.length = Math.max(4, base.length * (1 + breath * 0.004));
        } else if (role === "rightLeg") {
          pose.rotation = base.rotation + sway * 0.45;
        } else if (role === "leftLeg") {
          pose.rotation = base.rotation - sway * 0.45;
        }
        return {
          frame: pose.frame,
          x: round(pose.x, 2),
          y: round(pose.y, 2),
          rotation: round(pose.rotation, 2),
          length: round(pose.length, 2),
          scaleX: round(pose.scaleX, 3),
          scaleY: round(pose.scaleY, 3),
        };
      }

      function idleRole(node) {
        if (node.role) return node.role;
        const name = String(node.name || "").toLowerCase();
        if (name.includes("head") || name.includes("\u5934")) return "head";
        if (name.includes("torso") || name.includes("\u8eaf\u5e72") || name.includes("\u810a\u690e")) return "torso";
        if (name.includes("rightarm") || name.includes("\u53f3\u81c2")) return "rightArm";
        if (name.includes("leftarm") || name.includes("\u5de6\u81c2")) return "leftArm";
        if (name.includes("rightleg") || name.includes("\u53f3\u817f")) return "rightLeg";
        if (name.includes("leftleg") || name.includes("\u5de6\u817f")) return "leftLeg";
        return "";
      }

      function buildJumpTimelines(nodes, duration = 47) {
        return Object.fromEntries(nodes.map((node) => [node.id, buildJumpTimelineForNode(node, duration)]));
      }

      function buildJumpTimelineForNode(node, duration = 47) {
        const frames = [0, 8, 14, 24, 34, 42].map((frame) => Math.min(duration, frame));
        const base = {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        };
        return frames.map((frame, index) => jumpPoseAtFrame(node, base, frame, index));
      }

      function jumpPoseAtFrame(node, base, frame, index) {
        const phase = ["ready", "crouch", "takeoff", "apex", "fall", "land"][index] || "ready";
        const role = jumpRole(node);
        const partIndex = nodePartIndex(node);
        const pose = { frame, ...base };

        if (!node.parentId) {
          const rootY = {
            ready: 0,
            crouch: 18,
            takeoff: -38,
            apex: -96,
            fall: -52,
            land: 10,
          };
          const rootTilt = {
            ready: 0,
            crouch: -1.5,
            takeoff: 3,
            apex: 0,
            fall: -2,
            land: -1,
          };
          pose.y = base.y + rootY[phase];
          pose.rotation = base.rotation + rootTilt[phase];
        }

        if (role === "head") {
          pose.rotation += { ready: 0, crouch: 4, takeoff: -5, apex: -2, fall: 3, land: 5 }[phase];
          pose.y += { ready: 0, crouch: 1, takeoff: -1, apex: -2, fall: 1, land: 2 }[phase];
        } else if (role === "torso") {
          const torsoDepth = partIndex >= 3 ? 1.4 : 1;
          pose.rotation =
            base.rotation + ({ ready: 0, crouch: 8, takeoff: -10, apex: -4, fall: 5, land: 10 }[phase] * torsoDepth);
          pose.length = Math.max(
            4,
            base.length * (1 + { ready: 0, crouch: -0.04, takeoff: 0.025, apex: 0.01, fall: -0.01, land: -0.05 }[phase]),
          );
        } else if (role === "rightArm") {
          const lower = partIndex >= 2 ? 1.35 : 1;
          pose.rotation = base.rotation + ({ ready: 0, crouch: 20, takeoff: -28, apex: -18, fall: 14, land: 24 }[phase] * lower);
          pose.length = Math.max(4, base.length * (1 + { ready: 0, crouch: -0.015, takeoff: 0.02, apex: 0, fall: 0, land: -0.01 }[phase]));
        } else if (role === "leftArm") {
          const lower = partIndex >= 2 ? 1.35 : 1;
          pose.rotation = base.rotation + ({ ready: 0, crouch: -18, takeoff: 32, apex: 24, fall: -10, land: -20 }[phase] * lower);
          pose.length = Math.max(4, base.length * (1 + { ready: 0, crouch: -0.015, takeoff: 0.02, apex: 0, fall: 0, land: -0.01 }[phase]));
        } else if (role === "rightLeg") {
          const lower = partIndex >= 2 ? 1.25 : 1;
          pose.rotation = base.rotation + ({ ready: 0, crouch: -24, takeoff: 18, apex: 34, fall: 8, land: -30 }[phase] * lower);
          pose.length = Math.max(4, base.length * (1 + { ready: 0, crouch: -0.055, takeoff: 0.035, apex: 0.005, fall: -0.015, land: -0.06 }[phase]));
        } else if (role === "leftLeg") {
          const lower = partIndex >= 2 ? 1.25 : 1;
          pose.rotation = base.rotation + ({ ready: 0, crouch: 22, takeoff: -16, apex: -28, fall: -6, land: 28 }[phase] * lower);
          pose.length = Math.max(4, base.length * (1 + { ready: 0, crouch: -0.055, takeoff: 0.035, apex: 0.005, fall: -0.015, land: -0.06 }[phase]));
        }

        return {
          frame: pose.frame,
          x: round(pose.x, 2),
          y: round(pose.y, 2),
          rotation: round(pose.rotation, 2),
          length: round(pose.length, 2),
          scaleX: round(pose.scaleX, 3),
          scaleY: round(pose.scaleY, 3),
        };
      }

      function jumpRole(node) {
        const name = String(node.name || "");
        if (node.role === "torso" && /\u8eaf\u5e72\s*[56]/.test(name)) return "leftArm";
        return idleRole(node);
      }

      function nodePartIndex(node) {
        const match = String(node.name || "").match(/(\d+)\s*$/);
        return match ? Number(match[1]) : 1;
      }

      async function loadProjectJsonFile(url) {
        try {
          const response = await fetch(url, { cache: "no-store" });
          if (!response.ok) return null;
          const data = await response.json();
          return data?.format === "spine-node-timeline-editor" ? data : null;
        } catch (error) {
          console.warn("Failed to load project JSON", error);
          return null;
        }
      }

      async function switchSpineUnitContext(unitType) {
        unitType = SPINE_UNIT_CONFIGS[unitType] ? unitType : "swordsman";
        const config = getSpineUnitConfig(unitType);
        if (unitType === state.currentUnitType) {
          resetSpineUnitSelect();
          return true;
        }
        if (config.enabled === false) {
          resetSpineUnitSelect();
          return false;
        }
        if (!confirmSpineUnitSwitch(state.currentUnitType, unitType)) {
          resetSpineUnitSelect();
          return false;
        }
        const projectUrl = spineUnitRuntimeProjectUrl(unitType);
        const project = await loadProjectJsonFile(projectUrl);
        if (!project) {
          resetSpineUnitSelect();
          toast(`Failed to load ${config.label} project.`);
          return false;
        }
        await refreshCurrentUnitAssetImages(unitType);
        applyProjectData(project, { unitType });
        state.currentUnitType = unitType;
        renderSpineUnitFeatureGroups();
        renderAll();
        resetSpineUnitSelect();
        return true;
      }

      async function loadInitialSpineUnitProject() {
        const projectUrl = spineUnitRuntimeProjectUrl(state.currentUnitType);
        const project = await loadProjectJsonFile(projectUrl);
        await refreshCurrentUnitAssetImages(state.currentUnitType);
        if (project) {
          applyProjectData(project, { unitType: state.currentUnitType });
        }
        renderAll();
      }

      async function loadNewVersionSample() {
        const preferredProjectUrls = [
          "/src/faxian/leg/swordsman/project.json",
          "/src/faxian/leg/new-version-spine-project.json",
        ];
        for (const projectUrl of preferredProjectUrls) {
          const savedProject = await loadProjectJsonFile(projectUrl);
          if (!savedProject) continue;
          applyProjectData(savedProject);
          renderAll();
          toast(`Loaded ${projectUrl.split("/").pop() || "project.json"}`);
          return;
        }
        const savedProject = await loadProjectJsonFile("/src/faxian/leg/new-version-spine-project.json");
        if (savedProject) {
          applyProjectData(savedProject);
          renderAll();
          toast("Loaded new-version action data from JSON.");
          return;
        }
        if (window.RECOVERED_SPINE_PROJECT) {
          applyProjectData(window.RECOVERED_SPINE_PROJECT);
          renderAll();
          toast("Loaded recovered new-version action data.");
          return;
        }
        const layout = window.FAXIAN_USER_SPINE_LAYOUT;
        if (!layout?.bones?.length || !layout?.parts?.length) {
          toast("New-version skeleton data not found.");
          return;
        }
        applyProjectData(buildNewVersionProject(layout));
        renderAll();
        toast("Loaded new-version sample.");
      }

      function buildNewVersionProject(layout) {
        const scale = 0.26;
        const offset = { x: 170, y: 0 };
        const colors = {
          head: "#77c66e",
          torso: "#e6a23c",
          leftArm: "#4d8ecf",
          rightArm: "#d96a7b",
          leftLeg: "#9a7af0",
          rightLeg: "#70c99b",
          sword: "#d8d2bd",
        };
        const imageKeys = {
          head: "newHead",
          torso: "newTorso",
          leftArm: "newLeftArm",
          rightArm: "newRightArm",
          leftLeg: "newLeftLeg",
          rightLeg: "newRightLeg",
          sword: "newSword",
        };
        const toStage = (point) => ({
          x: point.x * scale + offset.x,
          y: point.y * scale + offset.y,
        });
        const samePoint = (a, b) => distance(a, b) <= 1.5;
        const nodeByBoneId = new Map();
        const nodes = layout.bones.map((bone) => {
          const start = toStage(bone.pixelStart);
          const end = toStage(bone.pixelEnd);
          const parentBone = layout.bones.find(
            (candidate) => candidate.id !== bone.id && samePoint(candidate.pixelEnd, bone.pixelStart),
          );
          const parentNode = parentBone ? nodeByBoneId.get(parentBone.id) : null;
          const worldRotation = (Math.atan2(end.y - start.y, end.x - start.x) * 180) / Math.PI;
          const parentRotation = parentNode ? parentNode.worldRotation : 0;
          const parentEnd = parentNode
            ? {
                x: parentNode.worldStart.x + Math.cos((parentNode.worldRotation * Math.PI) / 180) * parentNode.length,
                y: parentNode.worldStart.y + Math.sin((parentNode.worldRotation * Math.PI) / 180) * parentNode.length,
              }
            : null;
          const localOffset = parentNode ? rotateVector(start.x - parentEnd.x, start.y - parentEnd.y, -parentRotation) : start;
          const node = {
            id: bone.id,
            name: bone.name,
            parentId: parentNode?.id || null,
            x: parentNode ? round(localOffset.x, 2) : round(start.x, 2),
            y: parentNode ? round(localOffset.y, 2) : round(start.y, 2),
            rotation: round(worldRotation - parentRotation, 2),
            length: round(distance(start, end), 2),
            scaleX: 1,
            scaleY: 1,
            color: colors[bone.partId] || "#35b6b4",
            role: bone.partId,
            worldStart: start,
            worldRotation,
          };
          nodeByBoneId.set(bone.id, node);
          return node;
        });
        addVirtualSwordNodeFromPart(layout, nodes, toStage, colors);

        const idleTimelines = {};
        nodes.forEach((node) => {
          const { worldStart, worldRotation, ...cleanNode } = node;
          Object.assign(node, cleanNode);
          node.bindPose = normalizeBindPose(node);
          idleTimelines[node.id] = buildIdleTimelineForNode(node, 47);
          delete node.worldStart;
          delete node.worldRotation;
        });
        const jumpTimelines = buildJumpTimelines(nodes, 47);

        const partBoneIds = resolveNewVersionPartBoneIds(layout.bones);
        for (const part of layout.parts) {
          const partBones = (partBoneIds[part.id] || []).map((id) => layout.bones.find((bone) => bone.id === id)).filter(Boolean);
          const skinBoneIds =
            partBones.length > 0
              ? partBones.map((bone) => bone.id)
              : fallbackSkinBoneIds(part.id, layout.bones);
          const owner = nodes.find((node) => node.id === skinBoneIds[0]);
          if (!owner) continue;
          owner.attachment = {
            image: imageKeys[part.id],
            chainTo: null,
            width: 48,
            alpha: 1,
            layer: part.layer,
            anchorX: part.anchorX,
            lengthScale: 1,
            reverse: false,
            segments: false,
            fullSkin: true,
            skinBoneIds,
            rotationOffset: 0,
            offsetX: 0,
            offsetY: 0,
            restPart: {
              partId: part.id,
              x: round(part.x * scale + offset.x, 2),
              y: round(part.y * scale + offset.y, 2),
              scale: round(part.scale * scale, 4),
              rotation: part.rotation,
              anchorX: part.anchorX,
              anchorY: part.anchorY,
            },
          };
        }

        return {
          format: "spine-node-timeline-editor",
          version: 1,
          name: "new_version",
          fps: 36,
          duration: 47,
          nodes,
          timelines: jumpTimelines,
          selectedActionId: "jump",
          actions: [
            {
              id: "idle",
              name: "idle",
              duration: 47,
              timelines: idleTimelines,
            },
            {
              id: "jump",
              name: "jump",
              duration: 47,
              timelines: jumpTimelines,
            },
          ],
        };
      }

      function fallbackSkinBoneIds(partId, bones) {
        return [];
      }

      function resolveNewVersionPartBoneIds(bones) {
        const byPart = (partId) => bones.filter((bone) => bone.partId === partId).map((bone) => bone.id);
        const torsoBones = bones.filter((bone) => bone.partId === "torso");
        return {
          head: byPart("head"),
          torso: torsoBones.slice(0, 4).map((bone) => bone.id),
          rightArm: byPart("rightArm"),
          leftArm: torsoBones.slice(4, 6).map((bone) => bone.id),
          leftLeg: byPart("leftLeg"),
          rightLeg: byPart("rightLeg"),
          sword: byPart("sword"),
        };
      }

      function addVirtualSwordNodeFromPart(layout, nodes, toStage, colors) {
        if (layout.bones.some((bone) => bone.partId === "sword")) return;
        const swordPart = layout.parts.find((part) => part.id === "sword");
        if (!swordPart) return;
        const usedIds = new Set(nodes.map((node) => node.id));
        let id = "sword-bone";
        let suffix = 2;
        while (usedIds.has(id)) {
          id = `sword-bone-${suffix}`;
          suffix += 1;
        }
        const start = toStage({ x: swordPart.x, y: swordPart.y });
        const spec = materialReplacementSpecsForUnit().find((item) => item.id === "sword");
        const length = Math.max(24, (spec?.targetHeight || 240) * (Number(swordPart.scale) || 1) * 0.26);
        const worldRotation = (Number(swordPart.rotation) || 0) + 90;
        const rightArmNodes = nodes.filter((node) => node.role === "rightArm");
        const parentNode = rightArmNodes[rightArmNodes.length - 1] || null;
        const parentRotation = parentNode ? parentNode.worldRotation : 0;
        const parentEnd = parentNode
          ? {
              x: parentNode.worldStart.x + Math.cos((parentNode.worldRotation * Math.PI) / 180) * parentNode.length,
              y: parentNode.worldStart.y + Math.sin((parentNode.worldRotation * Math.PI) / 180) * parentNode.length,
            }
          : null;
        const localOffset = parentNode ? rotateVector(start.x - parentEnd.x, start.y - parentEnd.y, -parentRotation) : start;
        nodes.push({
          id,
          name: "sword 1",
          parentId: parentNode?.id || null,
          x: parentNode ? round(localOffset.x, 2) : round(start.x, 2),
          y: parentNode ? round(localOffset.y, 2) : round(start.y, 2),
          rotation: round(worldRotation - parentRotation, 2),
          length: round(length, 2),
          scaleX: 1,
          scaleY: 1,
          color: colors.sword || "#d8d2bd",
          role: "sword",
          worldStart: start,
          worldRotation,
        });
        layout.bones.push({
          id,
          name: "sword 1",
          partId: "sword",
          pixelStart: { x: swordPart.x, y: swordPart.y },
          pixelEnd: {
            x: swordPart.x + Math.cos((worldRotation * Math.PI) / 180) * length / 0.26,
            y: swordPart.y + Math.sin((worldRotation * Math.PI) / 180) * length / 0.26,
          },
        });
      }

      function rotateVector(x, y, degrees) {
        const angle = (degrees * Math.PI) / 180;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return {
          x: x * cos - y * sin,
          y: x * sin + y * cos,
        };
      }

      function loadSample() {
        applyProjectData({
          fps: 36,
          duration: 96,
          nodes: [
            {
              id: "root",
              name: "root",
              parentId: null,
              x: 420,
              y: 330,
              rotation: -90,
              length: 90,
              scaleX: 1,
              scaleY: 1,
              color: "#35b6b4",
            },
            {
              id: "torso",
              name: "torso",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: 0,
              length: 110,
              scaleX: 1,
              scaleY: 1,
              color: "#e6a23c",
              attachment: {
                image: "body",
                width: 61,
                alpha: 1,
                anchorX: 0.5,
                lengthScale: 1.55,
                reverse: true,
                segments: false,
                },
            },
            {
              id: "head",
              name: "head",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: 0,
              length: 42,
              scaleX: 1,
              scaleY: 1,
              color: "#77c66e",
            },
            {
              id: "arm",
              name: "arm",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: -45,
              length: 88,
              scaleX: 1,
              scaleY: 1,
              color: "#d96a7b",
            },
          ],
          timelines: {
            root: [
              { frame: 0, x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
              { frame: 48, x: 420, y: 330, rotation: -105, length: 90, scaleX: 1, scaleY: 1 },
              { frame: 96, x: 420, y: 330, rotation: -90, length: 90, scaleX: 1, scaleY: 1 },
            ],
            torso: [
              { frame: 0, x: 0, y: 0, rotation: 0, length: 110, scaleX: 1, scaleY: 1 },
              { frame: 32, x: 0, y: 0, rotation: -9, length: 110, scaleX: 1, scaleY: 1 },
              { frame: 64, x: 0, y: 0, rotation: 9, length: 110, scaleX: 1, scaleY: 1 },
              { frame: 96, x: 0, y: 0, rotation: 0, length: 110, scaleX: 1, scaleY: 1 },
            ],
            head: [
              { frame: 0, x: 0, y: 0, rotation: 0, length: 42, scaleX: 1, scaleY: 1 },
              { frame: 48, x: 0, y: 0, rotation: 16, length: 42, scaleX: 1, scaleY: 1 },
              { frame: 96, x: 0, y: 0, rotation: 0, length: 42, scaleX: 1, scaleY: 1 },
            ],
            arm: [
              { frame: 0, x: 0, y: 0, rotation: -45, length: 88, scaleX: 1, scaleY: 1 },
              { frame: 24, x: 0, y: 0, rotation: -112, length: 88, scaleX: 1, scaleY: 1 },
              { frame: 48, x: 0, y: 0, rotation: 20, length: 88, scaleX: 1, scaleY: 1 },
              { frame: 72, x: 0, y: 0, rotation: -78, length: 88, scaleX: 1, scaleY: 1 },
              { frame: 96, x: 0, y: 0, rotation: -45, length: 88, scaleX: 1, scaleY: 1 },
            ],
          },
        });
        renderAll();
      }

      function loadSideWalkSample() {
        const frames = [0, 12, 24, 36, 48];
        const keySet = (values) =>
          frames.map((frame, index) => ({
            frame,
            x: values.x?.[index] ?? 0,
            y: values.y?.[index] ?? 0,
            rotation: values.rotation[index],
            length: values.length,
            scaleX: 1,
            scaleY: 1,
          }));
        applyProjectData({
          fps: 36,
          duration: 48,
          nodes: [
            {
              id: "root",
              name: "hip_root",
              parentId: null,
              x: 332,
              y: 420,
              rotation: 180,
              length: 26,
              scaleX: 1,
              scaleY: 1,
              color: "#35b6b4",
            },
            {
              id: "torso",
              name: "torso",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: 96,
              length: 92,
              scaleX: 1,
              scaleY: 1,
              color: "#e6a23c",
              attachment: {
                image: "body",
                chainTo: null,
                width: 61,
                alpha: 1,
                layer: 1,
                anchorX: 0.5,
                lengthScale: 1.55,
                reverse: true,
                segments: false,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: -23,
                hemEnabled: true,
                hemX: 0.5,
                hemY: 0.68,
                hemLength: 0.75,
                hemAngle: 90,
              },
            },
            {
              id: "head",
              name: "head",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: 0,
              length: 34,
              scaleX: 1,
              scaleY: 1,
              color: "#77c66e",
              attachment: {
                image: "head",
                chainTo: null,
                width: 67,
                alpha: 1,
                layer: -1,
                anchorX: 0.5,
                lengthScale: 1.7,
                reverse: false,
                segments: false,
                rotationOffset: 0,
                offsetX: -13,
                offsetY: -28,
                scarfEnabled: true,
                scarfSplit: 0.52,
                scarfRootX: 0.52,
                scarfRootY: 0.4,
                scarfLength: 0.55,
                scarfAngle: 127,
                scarfStiffness: 0.09,
                scarfDamping: 0.84,
                scarfGravity: 740,
                scarfWave: 1.8,
              },
            },
            {
              id: "front_upper_arm",
              name: "front_upper_arm",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: 232,
              length: 52,
              scaleX: 1,
              scaleY: 1,
              color: "#d96a7b",
              attachment: {
                image: "arm",
                chainTo: "front_lower_arm",
                width: 48,
                alpha: 1,
                layer: 20,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
                lower: {
                  width: 48,
                  alpha: 1,
                  anchorX: 0.5,
                  rotationOffset: 38,
                  offsetX: 0,
                  offsetY: 0,
                },
              },
            },
            {
              id: "front_lower_arm",
              name: "front_lower_arm",
              parentId: "front_upper_arm",
              x: 0,
              y: 0,
              rotation: -28,
              length: 46,
              scaleX: 1,
              scaleY: 1,
              color: "#e28d9c",
            },
            {
              id: "back_upper_arm",
              name: "back_upper_arm",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: 152,
              length: 50,
              scaleX: 1,
              scaleY: 1,
              color: "#8a5fbf",
              attachment: {
                image: "arm",
                chainTo: "back_lower_arm",
                width: 44,
                alpha: 0.72,
                layer: -10,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
                lower: {
                  width: 44,
                  alpha: 0.72,
                  anchorX: 0.5,
                  rotationOffset: 34,
                  offsetX: 0,
                  offsetY: -5,
                },
              },
            },
            {
              id: "back_lower_arm",
              name: "back_lower_arm",
              parentId: "back_upper_arm",
              x: 0,
              y: 0,
              rotation: -18,
              length: 44,
              scaleX: 1,
              scaleY: 1,
              color: "#b08ad6",
            },
            {
              id: "front_upper_leg",
              name: "front_upper_leg",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: -58,
              length: 70,
              scaleX: 1,
              scaleY: 1,
              color: "#4d8ecf",
              attachment: {
                image: "leg",
                chainTo: "front_lower_leg",
                width: 52,
                alpha: 1,
                layer: 0,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
              },
            },
            {
              id: "front_lower_leg",
              name: "front_lower_leg",
              parentId: "front_upper_leg",
              x: 0,
              y: 0,
              rotation: 22,
              length: 66,
              scaleX: 1,
              scaleY: 1,
              color: "#7eaee8",
            },
            {
              id: "back_upper_leg",
              name: "back_upper_leg",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: -118,
              length: 70,
              scaleX: 1,
              scaleY: 1,
              color: "#3aa877",
              attachment: {
                image: "leg",
                chainTo: "back_lower_leg",
                width: 48,
                alpha: 0.72,
                layer: -1,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
              },
            },
            {
              id: "back_lower_leg",
              name: "back_lower_leg",
              parentId: "back_upper_leg",
              x: 0,
              y: 0,
              rotation: 42,
              length: 66,
              scaleX: 1,
              scaleY: 1,
              color: "#70c99b",
            },
          ],
          timelines: {
            root: keySet({
              x: [332, 324.0672259963335, 316, 309.74678323852606, 332],
              y: [420, 413.9985057604049, 420, 414.1925846747223, 420],
              rotation: [180, -169.21799674272063, 180, -164.291978920584, 180],
              length: 26,
            }),
            torso: keySet({
              rotation: [96, 78.41918474914729, 96, 81.68075197856724, 96],
              length: 92,
            }),
            head: keySet({
              rotation: [-4, 2.389909885030036, -4, -3.103983822043176, -4],
              length: 34,
            }),
            front_upper_arm: keySet({
              rotation: [232, 188.7993969670677, 154, 184.01835031993323, 232],
              length: 52,
            }),
            front_lower_arm: keySet({
              rotation: [-28, -10.034688025596239, -36, -11.217696362223464, -28],
              length: 46,
            }),
            back_upper_arm: keySet({
              rotation: [152, 184.37056067273062, 228, 186.62873481474213, 152],
              length: 50,
            }),
            back_lower_arm: keySet({
              rotation: [-18, -19.46386131675412, -20, -19.684168575935402, -18],
              length: 44,
            }),
            front_upper_leg: keySet({
              rotation: [-58, 258.9202961661567, -126, 242.44328903357348, -58],
              length: 70,
            }),
            front_lower_leg: keySet({
              rotation: [22, 51.89965903356614, 18, -17.197740087620502, 22],
              length: 66,
            }),
            back_upper_leg: keySet({
              rotation: [-118, 255.42731789544456, -58, 268.8033641486692, -118],
              length: 70,
            }),
            back_lower_leg: keySet({
              rotation: [42, -7.164689087851912, 18, 53.28172360479192, 42],
              length: 66,
            }),
          },
        });
        renderAll();
        toast("Loaded side-walk sample.");
      }

      function loadSideSlashSample() {
        loadSideWalkSample();
        const frames = [0, 6, 12, 18, 24, 36];
        const keySet = (values) =>
          frames.map((frame, index) => ({
            frame,
            x: values.x?.[index] ?? 0,
            y: values.y?.[index] ?? 0,
            rotation: values.rotation[index],
            length: values.length,
            scaleX: 1,
            scaleY: 1,
          }));
        state.fps = 24;
        state.duration = 36;
        state.currentFrame = 0;
        state.playing = false;
        state.selectedNodeId = "front_upper_arm";
        state.selectedKey = null;
        dynamicScarves.clear();
        state.timelines = {
          root: keySet({
            x: [332, 332, 333, 332, 331, 332],
            y: [420, 419, 418, 421, 420, 420],
            rotation: [180, 178, 176, 183, 181, 180],
            length: 26,
          }),
          torso: keySet({
            rotation: [96, 108, 116, 86, 92, 96],
            length: 92,
          }),
          head: keySet({
            rotation: [-4, -8, -12, 4, -2, -4],
            length: 34,
          }),
          front_upper_arm: keySet({
            rotation: [54, 14, 88, 146, 102, 54],
            length: 52,
          }),
          front_lower_arm: keySet({
            rotation: [-20, 18, 15, 7, 10, -20],
            length: 46,
          }),
          back_upper_arm: keySet({
            rotation: [128, 110, 96, 132, 142, 128],
            length: 50,
          }),
          back_lower_arm: keySet({
            rotation: [10, -8, -16, 8, 4, 10],
            length: 44,
          }),
          front_upper_leg: keySet({
            rotation: [-58, -64, -72, -54, -56, -58],
            length: 70,
          }),
          front_lower_leg: keySet({
            rotation: [22, 20, 16, 26, 24, 22],
            length: 66,
          }),
          back_upper_leg: keySet({
            rotation: [-118, -112, -104, -122, -120, -118],
            length: 70,
          }),
          back_lower_leg: keySet({
            rotation: [42, 36, 30, 48, 44, 42],
            length: 66,
          }),
        };
        renderAll();
        toast("Loaded side-slash sample.");
      }

      function loadThreeQuarterSample() {
        const poseKey = (id, pose) => [
          { frame: 0, ...pose },
          { frame: 48, ...pose },
        ];
        const nodePose = (rotation, length, x = 0, y = 0) => ({
          x,
          y,
          rotation,
          length,
          scaleX: 1,
          scaleY: 1,
        });
        applyProjectData({
          fps: 36,
          duration: 48,
          nodes: [
            {
              id: "root",
              name: "hip_root",
              parentId: null,
              x: 390,
              y: 430,
              rotation: 166,
              length: 28,
              scaleX: 1,
              scaleY: 1,
              color: "#35b6b4",
            },
            {
              id: "front_hip",
              name: "front_hip",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: -18,
              length: 18,
              scaleX: 1,
              scaleY: 1,
              color: "#5aa1dd",
            },
            {
              id: "back_hip",
              name: "back_hip",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: 22,
              length: 14,
              scaleX: 1,
              scaleY: 1,
              color: "#4ba06f",
            },
            {
              id: "torso",
              name: "torso_70deg",
              parentId: "root",
              x: 0,
              y: 0,
              rotation: 82,
              length: 94,
              scaleX: 1,
              scaleY: 1,
              color: "#e6a23c",
              attachment: {
                image: "body",
                chainTo: null,
                width: 70,
                alpha: 1,
                layer: 1,
                anchorX: 0.5,
                lengthScale: 1.5,
                reverse: true,
                segments: false,
                rotationOffset: -7,
                offsetX: 1,
                offsetY: -22,
                hemEnabled: true,
                hemX: 0.5,
                hemY: 0.68,
                hemLength: 0.75,
                hemAngle: 90,
                scarfStiffness: 0.06,
                scarfDamping: 0.84,
                scarfGravity: 420,
                scarfWave: 1,
              },
            },
            {
              id: "front_shoulder",
              name: "front_shoulder",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: 16,
              length: 20,
              scaleX: 1,
              scaleY: 1,
              color: "#f08a98",
            },
            {
              id: "back_shoulder",
              name: "back_shoulder",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: -18,
              length: 16,
              scaleX: 1,
              scaleY: 1,
              color: "#9a73cc",
            },
            {
              id: "head",
              name: "head_70deg",
              parentId: "torso",
              x: 0,
              y: 0,
              rotation: -2,
              length: 35,
              scaleX: 1,
              scaleY: 1,
              color: "#77c66e",
              attachment: {
                image: "head",
                chainTo: null,
                width: 70,
                alpha: 1,
                layer: 4,
                anchorX: 0.5,
                lengthScale: 1.65,
                reverse: false,
                segments: false,
                rotationOffset: -6,
                offsetX: -8,
                offsetY: -30,
                scarfEnabled: true,
                scarfSplit: 0.52,
                scarfRootX: 0.52,
                scarfRootY: 0.4,
                scarfLength: 0.55,
                scarfAngle: 127,
                scarfStiffness: 0.09,
                scarfDamping: 0.84,
                scarfGravity: 740,
                scarfWave: 1.8,
              },
            },
            {
              id: "front_upper_arm",
              name: "front_upper_arm",
              parentId: "front_shoulder",
              x: 0,
              y: 0,
              rotation: 222,
              length: 54,
              scaleX: 1,
              scaleY: 1,
              color: "#d96a7b",
              attachment: {
                image: "arm",
                chainTo: "front_lower_arm",
                width: 50,
                alpha: 1,
                layer: 24,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
                lower: {
                  width: 50,
                  alpha: 1,
                  anchorX: 0.5,
                  rotationOffset: 36,
                  offsetX: 0,
                  offsetY: 0,
                },
              },
            },
            {
              id: "front_lower_arm",
              name: "front_lower_arm",
              parentId: "front_upper_arm",
              x: 0,
              y: 0,
              rotation: -18,
              length: 47,
              scaleX: 1,
              scaleY: 1,
              color: "#e28d9c",
            },
            {
              id: "back_upper_arm",
              name: "back_upper_arm",
              parentId: "back_shoulder",
              x: 0,
              y: 0,
              rotation: 166,
              length: 43,
              scaleX: 1,
              scaleY: 1,
              color: "#8a5fbf",
              attachment: {
                image: "arm",
                chainTo: "back_lower_arm",
                width: 38,
                alpha: 0.58,
                layer: -12,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
                lower: {
                  width: 38,
                  alpha: 0.58,
                  anchorX: 0.5,
                  rotationOffset: 28,
                  offsetX: 0,
                  offsetY: -4,
                },
              },
            },
            {
              id: "back_lower_arm",
              name: "back_lower_arm",
              parentId: "back_upper_arm",
              x: 0,
              y: 0,
              rotation: -24,
              length: 39,
              scaleX: 1,
              scaleY: 1,
              color: "#b08ad6",
            },
            {
              id: "front_upper_leg",
              name: "front_upper_leg",
              parentId: "front_hip",
              x: 0,
              y: 0,
              rotation: -64,
              length: 72,
              scaleX: 1,
              scaleY: 1,
              color: "#4d8ecf",
              attachment: {
                image: "leg",
                chainTo: "front_lower_leg",
                width: 54,
                alpha: 1,
                layer: 6,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
              },
            },
            {
              id: "front_lower_leg",
              name: "front_lower_leg",
              parentId: "front_upper_leg",
              x: 0,
              y: 0,
              rotation: 18,
              length: 67,
              scaleX: 1,
              scaleY: 1,
              color: "#7eaee8",
            },
            {
              id: "back_upper_leg",
              name: "back_upper_leg",
              parentId: "back_hip",
              x: 0,
              y: 0,
              rotation: -112,
              length: 63,
              scaleX: 1,
              scaleY: 1,
              color: "#3aa877",
              attachment: {
                image: "leg",
                chainTo: "back_lower_leg",
                width: 42,
                alpha: 0.58,
                layer: -8,
                anchorX: 0.5,
                lengthScale: 1,
                reverse: false,
                segments: true,
                rotationOffset: 0,
                offsetX: 0,
                offsetY: 0,
              },
            },
            {
              id: "back_lower_leg",
              name: "back_lower_leg",
              parentId: "back_upper_leg",
              x: 0,
              y: 0,
              rotation: 36,
              length: 58,
              scaleX: 1,
              scaleY: 1,
              color: "#70c99b",
            },
          ],
          timelines: {
            root: poseKey("root", nodePose(166, 28, 390, 430)),
            front_hip: poseKey("front_hip", nodePose(-18, 18)),
            back_hip: poseKey("back_hip", nodePose(22, 14)),
            torso: poseKey("torso", nodePose(82, 94)),
            front_shoulder: poseKey("front_shoulder", nodePose(16, 20)),
            back_shoulder: poseKey("back_shoulder", nodePose(-18, 16)),
            head: poseKey("head", nodePose(-2, 35)),
            front_upper_arm: poseKey("front_upper_arm", nodePose(222, 54)),
            front_lower_arm: poseKey("front_lower_arm", nodePose(-18, 47)),
            back_upper_arm: poseKey("back_upper_arm", nodePose(166, 43)),
            back_lower_arm: poseKey("back_lower_arm", nodePose(-24, 39)),
            front_upper_leg: poseKey("front_upper_leg", nodePose(-64, 72)),
            front_lower_leg: poseKey("front_lower_leg", nodePose(18, 67)),
            back_upper_leg: poseKey("back_upper_leg", nodePose(-112, 63)),
            back_lower_leg: poseKey("back_lower_leg", nodePose(36, 58)),
          },
        });
        renderAll();
        toast("Loaded 70-degree side skeleton sample.");
      }

      function setWorkspaceMode(mode) {
        state.workspaceMode = mode === "binding" ? "binding" : "animation";
        state.playing = false;
        state.selectedKey = null;
        poseOverrides.clear();
        if (isBindingMode()) {
          state.nodes.forEach((node) => {
            node.bindPose = normalizeBindPose(node.bindPose || node);
            Object.assign(node, node.bindPose);
          });
          if (!selectedPieceNode()) state.selectedPieceNodeId = pieceNodes()[0]?.id || null;
        }
        renderAll();
        toast(isBindingMode() ? "Entered binding mode: drag and property edits write into bindPose." : "Returned to animation timeline.");
      }

      function selectedWeaponNode() {
        const selected = selectedNode();
        if (isWeaponNode(selected)) return selected;
        return state.nodes.find((node) => isWeaponNode(node)) || null;
      }

      function isWeaponNode(node) {
        if (!node) return false;
        return (
          node.role === "sword" ||
          node.role === "weapon" ||
          node.attachment?.image === "newSword" ||
          /sword|weapon|\u5200|\u5251|\u6b66\u5668/i.test(`${node.id} ${node.name}`)
        );
      }

      function addWeaponBone() {
        const parent = selectedNode();
        const image = el.weaponImageSelect.value || "newSword";
        const id = uid("weapon");
        const node = {
          id,
          name: `weapon_${state.nodes.filter((item) => isWeaponNode(item)).length + 1}`,
          parentId: parent?.id || null,
          x: parent ? 0 : 420,
          y: parent ? 0 : 330,
          rotation: 0,
          length: 96,
          scaleX: 1,
          scaleY: 1,
          color: "#f5c84b",
          role: "sword",
          attachment: normalizeAttachment({
            ...createDefaultAttachment(image),
            image,
            width: image === "newSword" ? 34 : 48,
            lengthScale: image === "newSword" ? 1.25 : 1,
            layer: 20,
            anchorX: 0.5,
          }),
        };
        node.bindPose = normalizeBindPose(node);
        state.nodes.push(node);
        bindBoneToSelectedPiece(id);
        state.timelines[id] = [];
        state.selectedNodeId = id;
        renderAll();
        toast("Weapon bone added. You can continue dragging it or adjusting length and position.");
      }

      function addRootBone() {
        const id = uid("bone");
        const index = state.nodes.length;
        const node = {
          id,
          name: `bone_${index}`,
          parentId: null,
          x: 420,
          y: 330,
          rotation: 0,
          length: 80,
          scaleX: 1,
          scaleY: 1,
          color: ["#35b6b4", "#e6a23c", "#77c66e", "#d96a7b", "#4d8ecf"][index % 5],
        };
        node.bindPose = normalizeBindPose(node);
        state.nodes.push(node);
        bindBoneToSelectedPiece(id);
        state.timelines[id] = [];
        state.selectedNodeId = id;
        state.selectedKey = null;
        renderAll();
        toast("Independent bone added.");
      }

      function setBindingBoneTool(tool) {
        if (!isBindingMode()) setWorkspaceMode("binding");
        state.bindingBoneTool = state.bindingBoneTool === tool ? null : tool;
        state.pendingFreeBoneStart = null;
        state.pendingBoneParent = null;
        renderStatus();
        drawStage();
        toast(
          state.bindingBoneTool === "from-node"
            ? "请点击画布中已有骨骼的起点或终点，再点击新骨骼的终点。"
            : state.bindingBoneTool === "free"
              ? "Free add: click a start point and then an end point on canvas"
              : "Bone add tool exited",
        );
      }

      function findBoneEndpointAtPoint(point) {
        const radius = screenLengthToWorld(12);
        let best = null;
        for (const bone of sortedNodes().filter((node) => isCanvasVisibleNode(node))) {
          const pose = worldPose(bone);
          for (const [endpoint, position] of [["start", { x: pose.worldX, y: pose.worldY }], ["end", endPoint(pose)]]) {
            const gap = distance(point, position);
            if (gap <= radius && (!best || gap < best.gap)) best = { id: bone.id, endpoint, gap };
          }
        }
        return best;
      }

      function handleBindingBoneToolClick(point) {
        if (!isBindingMode() || !state.bindingBoneTool) return false;
        const piece = selectedPieceNode();
        if (!piece) {
          toast("Select a piece in the piece list first.");
          return true;
        }
        if (state.bindingBoneTool === "from-node") {
          if (!state.pendingBoneParent) {
            const hit = findBoneEndpointAtPoint(point);
            if (!hit) {
              toast("请点击已有骨骼的起点或终点；第一根骨骼请使用自由添加。");
              return true;
            }
            state.pendingBoneParent = hit;
            toast("起点已选择，请点击新骨骼的终点。");
            drawStage();
            return true;
          }
          const parent = state.nodes.find((node) => node.id === state.pendingBoneParent.id);
          if (isEditableBoneNode(parent)) createBoneFromParent(parent, point, state.pendingBoneParent.endpoint);
          state.pendingBoneParent = null;
          state.bindingBoneTool = null;
          renderAll();
          return true;
        }
        if (!state.pendingFreeBoneStart) {
          state.pendingFreeBoneStart = point;
          toast("Free-bone start point locked. Click an end point next.");
          renderStatus();
          drawStage();
          return true;
        }
        createFreeBone(state.pendingFreeBoneStart, point);
        state.pendingFreeBoneStart = null;
        state.bindingBoneTool = null;
        renderAll();
        return true;
      }

      function createBoneFromParent(parent, endWorld, parentEndpoint = "end") {
        const parentPose = worldPose(parent);
        const start = boneParentAnchor({ parentEndpoint }, parentPose);
        const id = uid("bone");
        const length = Math.max(4, distance(start, endWorld) / Math.max(0.001, Math.abs(parentPose.worldScaleX || 1)));
        const node = {
          id,
          name: `bone_${state.nodes.length}`,
          parentId: parent.id,
          parentEndpoint,
          x: 0,
          y: 0,
          rotation: (Math.atan2(endWorld.y - start.y, endWorld.x - start.x) * 180) / Math.PI - parentPose.worldRotation,
          length,
          scaleX: 1,
          scaleY: 1,
          color: "#8bd17c",
        };
        node.bindPose = normalizeBindPose(node);
        state.nodes.push(node);
        state.timelines[id] = [];
        bindBoneToSelectedPiece(id);
        state.selectedNodeId = id;
        toast("Created a bound bone from the selected node.");
      }

      function createFreeBone(startWorld, endWorld) {
        const id = uid("bone");
        const node = {
          id,
          name: `bone_${state.nodes.length}`,
          parentId: null,
          x: startWorld.x,
          y: startWorld.y,
          rotation: (Math.atan2(endWorld.y - startWorld.y, endWorld.x - startWorld.x) * 180) / Math.PI,
          length: Math.max(4, distance(startWorld, endWorld)),
          scaleX: 1,
          scaleY: 1,
          color: "#8bd17c",
        };
        node.bindPose = normalizeBindPose(node);
        state.nodes.push(node);
        state.timelines[id] = [];
        bindBoneToSelectedPiece(id);
        state.selectedNodeId = id;
        toast("Created a free bound bone.");
      }

      function addPieceFromImage(image, name = image) {
        const imageKey = image.startsWith(legAssetPrefix)
          ? registerLegAssetImage(image.slice(legAssetPrefix.length))
          : image;
        const source = warriorImages[imageKey];
        const id = uid("piece");
        const width = Math.max(1, source?.naturalWidth || source?.width || 80);
        const node = {
          id,
          name: String(name || `piece_${pieceNodes().length + 1}`).replace(/\.[^.]+$/, ""),
          parentId: null,
          x: 420,
          y: 330,
          rotation: 0,
          length: 4,
          scaleX: 1,
          scaleY: 1,
          color: "#8bd17c",
          role: "piece",
          bindPose: { x: 420, y: 330, rotation: 0, length: 4, scaleX: 1, scaleY: 1 },
          attachment: normalizeAttachment({
            image: imageKey,
            width,
            alpha: 1,
            layer: 10 + pieceNodes().length,
            fullSkin: true,
            skinBoneIds: [],
            restPart: {
              partId: id,
              x: 420,
              y: 330,
              scale: Math.min(1, 120 / width),
              rotation: 0,
              anchorX: 0.5,
              anchorY: 0.5,
            },
          }),
        };
        state.nodes.push(node);
        state.timelines[id] = [];
        state.selectedPieceNodeId = id;
        state.selectedNodeId = id;
        renderAll();
        toast("Piece added. You can drag it or use the right-side inputs to scale and rotate it.");
      }

      async function addPieceFromLegAssetInput() {
        const filename = window.prompt("Enter an image path under src/faxian/leg, for example sword.png or weapons/sword2.png");
        if (filename === null) return;
        const cleanName = normalizeLegAssetFilename(filename);
        const imageId = `${legAssetPrefix}${cleanName}`;
        const image = await loadImage(legAssetUrl(cleanName));
        warriorImages[imageId] = image;
        addPieceFromImage(imageId, cleanName);
      }

      function imagePixelToRestWorld(restPart, imageSize, pixelX, pixelY) {
        const anchorX = restPart.anchorX ?? 0.5;
        const anchorY = restPart.anchorY ?? 0.5;
        const localX = (pixelX - imageSize.width * anchorX) * (restPart.scale || 1);
        const localY = (pixelY - imageSize.height * anchorY) * (restPart.scale || 1);
        const angle = ((restPart.rotation || 0) * Math.PI) / 180;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return {
          x: (restPart.x || 0) + localX * cos - localY * sin,
          y: (restPart.y || 0) + localX * sin + localY * cos,
        };
      }

      function localFromWorldByParentPose(parentPose, world) {
        const anchor = endPoint(parentPose);
        const dx = world.x - anchor.x;
        const dy = world.y - anchor.y;
        const rad = (-parentPose.worldRotation * Math.PI) / 180;
        return {
          x: (dx * Math.cos(rad) - dy * Math.sin(rad)) / (parentPose.worldScaleX || 1),
          y: (dx * Math.sin(rad) + dy * Math.cos(rad)) / (parentPose.worldScaleY || 1),
        };
      }

      function worldFromLocalByParentPose(parentPose, local) {
        const anchor = endPoint(parentPose);
        const rad = (parentPose.worldRotation * Math.PI) / 180;
        const px = (local.x || 0) * (parentPose.worldScaleX || 1);
        const py = (local.y || 0) * (parentPose.worldScaleY || 1);
        return {
          x: anchor.x + px * Math.cos(rad) - py * Math.sin(rad),
          y: anchor.y + px * Math.sin(rad) + py * Math.cos(rad),
        };
      }

      function worldPoseFromParentContext(localPose, parentId, frame) {
        const anchoredLocal = parentId ? { ...localPose, x: 0, y: 0 } : localPose;
        if (!parentId) {
          return {
            ...anchoredLocal,
            worldX: anchoredLocal.x,
            worldY: anchoredLocal.y,
            worldRotation: anchoredLocal.rotation,
            worldScaleX: anchoredLocal.scaleX,
            worldScaleY: anchoredLocal.scaleY,
          };
        }
        const parent = state.nodes.find((node) => node.id === parentId);
        if (!parent) {
          return {
            ...anchoredLocal,
            worldX: anchoredLocal.x,
            worldY: anchoredLocal.y,
            worldRotation: anchoredLocal.rotation,
            worldScaleX: anchoredLocal.scaleX,
            worldScaleY: anchoredLocal.scaleY,
          };
        }
        const parentPose = worldPose(parent, frame);
        const worldPoint = worldFromLocalByParentPose(parentPose, anchoredLocal);
        return {
          ...anchoredLocal,
          worldX: worldPoint.x,
          worldY: worldPoint.y,
          worldRotation: parentPose.worldRotation + anchoredLocal.rotation,
          worldScaleX: parentPose.worldScaleX * anchoredLocal.scaleX,
          worldScaleY: parentPose.worldScaleY * anchoredLocal.scaleY,
        };
      }

      function localPoseForParentContext(worldPoseLike, parentId, frame) {
        if (!parentId) {
          return {
            x: worldPoseLike.worldX,
            y: worldPoseLike.worldY,
            rotation: worldPoseLike.worldRotation,
            length: worldPoseLike.length,
            scaleX: worldPoseLike.worldScaleX,
            scaleY: worldPoseLike.worldScaleY,
          };
        }
        const parent = state.nodes.find((node) => node.id === parentId);
        if (!parent) {
          return {
            x: worldPoseLike.worldX,
            y: worldPoseLike.worldY,
            rotation: worldPoseLike.worldRotation,
            length: worldPoseLike.length,
            scaleX: worldPoseLike.worldScaleX,
            scaleY: worldPoseLike.worldScaleY,
          };
        }
        const parentPose = worldPose(parent, frame);
        const localPoint = localFromWorldByParentPose(parentPose, {
          x: worldPoseLike.worldX,
          y: worldPoseLike.worldY,
        });
        return {
          x: 0,
          y: 0,
          rotation: worldPoseLike.worldRotation - parentPose.worldRotation,
          length: worldPoseLike.length,
          scaleX: worldPoseLike.worldScaleX / (parentPose.worldScaleX || 1),
          scaleY: worldPoseLike.worldScaleY / (parentPose.worldScaleY || 1),
        };
      }

      function convertNodeKeysToParentContext(node, fromParentId, toParentId, frameStart, frameEndExclusive = Infinity) {
        const keys = state.timelines[node.id] || [];
        if (!keys.some((item) => item.frame === frameStart)) {
          upsertKeyframe(node, copyPoseAtFrame(getLocalPose(node, frameStart), frameStart));
        }
        (state.timelines[node.id] || []).forEach((keyframe) => {
          if (keyframe.frame < frameStart || keyframe.frame >= frameEndExclusive) return;
          const worldPoseLike = worldPoseFromParentContext(keyframe, fromParentId, keyframe.frame);
          const localPose = localPoseForParentContext(worldPoseLike, toParentId, keyframe.frame);
          Object.assign(keyframe, localPose);
        });
      }


      function poseFromNodeAndParent(node, parentPose = null) {
        if (!parentPose) {
          return {
            ...node,
            worldX: node.x,
            worldY: node.y,
            worldRotation: node.rotation,
            worldScaleX: node.scaleX ?? 1,
            worldScaleY: node.scaleY ?? 1,
          };
        }
        const anchor = boneParentAnchor(node, parentPose);
        const rad = (parentPose.worldRotation * Math.PI) / 180;
        const px = (node.x || 0) * (parentPose.worldScaleX || 1);
        const py = (node.y || 0) * (parentPose.worldScaleY || 1);
        return {
          ...node,
          worldX: anchor.x + px * Math.cos(rad) - py * Math.sin(rad),
          worldY: anchor.y + px * Math.sin(rad) + py * Math.cos(rad),
          worldRotation: parentPose.worldRotation + (node.rotation || 0),
          worldScaleX: (parentPose.worldScaleX || 1) * (node.scaleX || 1),
          worldScaleY: (parentPose.worldScaleY || 1) * (node.scaleY || 1),
        };
      }

      function cloneRestPartForPiece(piece) {
        const source = piece?.attachment?.restPart || {
          partId: piece?.id || uid("part"),
          x: piece?.bindPose?.x || 420,
          y: piece?.bindPose?.y || 330,
          scale: 1,
          rotation: 0,
          anchorX: 0.5,
          anchorY: 0.5,
        };
        return {
          partId: source.partId,
          x: source.x || 0,
          y: source.y || 0,
          scale: Math.max(0.001, Number(source.scale) || 1),
          rotation: Number(source.rotation) || 0,
          anchorX: Number.isFinite(Number(source.anchorX)) ? Number(source.anchorX) : 0.5,
          anchorY: Number.isFinite(Number(source.anchorY)) ? Number(source.anchorY) : 0.5,
        };
      }

      function createBindingBone(name, startWorld, endWorld, color, role = "bow", parentNode = null, parentPose = null) {
        const id = uniqueNodeId(name);
        const resolvedParentPose = parentNode ? parentPose || worldPose(parentNode) : null;
        const localStart = resolvedParentPose
          ? localFromWorldByParentPose(resolvedParentPose, startWorld)
          : { x: startWorld.x, y: startWorld.y };
        const parentRotation = resolvedParentPose?.worldRotation || 0;
        const parentScaleX = Math.abs(resolvedParentPose?.worldScaleX || 1);
        const worldRotation = (Math.atan2(endWorld.y - startWorld.y, endWorld.x - startWorld.x) * 180) / Math.PI;
        const length = Math.max(4, distance(startWorld, endWorld) / Math.max(0.001, parentScaleX));
        return {
          id,
          name,
          parentId: parentNode?.id || null,
          x: localStart.x,
          y: localStart.y,
          rotation: worldRotation - parentRotation,
          length,
          scaleX: 1,
          scaleY: 1,
          color,
          role,
          bindPose: {
            x: localStart.x,
            y: localStart.y,
            rotation: worldRotation - parentRotation,
            length,
            scaleX: 1,
            scaleY: 1,
          },
        };
      }

      function createGeneratedPieceNode(name, image, restPart, layer, skinBoneIds) {
        const source = warriorImages[image];
        const width = Math.max(1, source?.naturalWidth || source?.width || 80);
        const id = uid("piece");
        return {
          id,
          name,
          parentId: null,
          x: restPart.x || 420,
          y: restPart.y || 330,
          rotation: 0,
          length: 4,
          scaleX: 1,
          scaleY: 1,
          color: "#8bd17c",
          role: "piece",
          bindPose: { x: restPart.x || 420, y: restPart.y || 330, rotation: 0, length: 4, scaleX: 1, scaleY: 1 },
          attachment: normalizeAttachment({
            image,
            width,
            alpha: 1,
            layer,
            fullSkin: true,
            skinBoneIds,
            restPart: {
              ...restPart,
              partId: id,
            },
          }),
        };
      }

      function endLocalFromPose(pose) {
        const startX = Number(pose?.x) || 0;
        const startY = Number(pose?.y) || 0;
        const rotation = ((Number(pose?.rotation) || 0) * Math.PI) / 180;
        const length = Math.max(4, Number(pose?.length) || 80);
        return {
          x: startX + Math.cos(rotation) * length,
          y: startY + Math.sin(rotation) * length,
        };
      }

      function applyNodePose(node, patch, persist = true) {
        if (!persist) {
          setNodePoseTransient(node, patch);
          return;
        }
        Object.assign(node, patch);
        poseOverrides.set(node.id, {
          x: node.x,
          y: node.y,
          rotation: node.rotation,
          length: node.length,
          scaleX: node.scaleX,
          scaleY: node.scaleY,
        });
        if (persist) {
          syncKeyAtCurrentFrame(node);
          drag?.touched?.add(node.id);
        }
      }

      function applyBoneBetweenWorldPoints(node, startWorld, endWorld, persist = true) {
        const parent = node.parentId ? state.nodes.find((item) => item.id === node.parentId) : null;
        const parentPose = parent ? worldPose(parent) : null;
        const localStart = parentPose
          ? localFromWorldByParentPose(parentPose, startWorld)
          : { x: startWorld.x, y: startWorld.y };
        const parentRotation = parentPose?.worldRotation || 0;
        const parentScaleX = Math.abs(parentPose?.worldScaleX || 1);
        applyNodePose(node, {
          x: localStart.x,
          y: localStart.y,
          rotation: (Math.atan2(endWorld.y - startWorld.y, endWorld.x - startWorld.x) * 180) / Math.PI - parentRotation,
          length: Math.max(4, distance(startWorld, endWorld) / Math.max(0.001, parentScaleX)),
        }, persist);
      }

      function applyChildBoneEndpointFromBind(node, endLocalYDelta) {
        const bind = normalizeBindPose(node.bindPose || node);
        const start = { x: bind.x, y: bind.y };
        const end = endLocalFromPose(bind);
        const targetEnd = { x: end.x, y: end.y + endLocalYDelta };
        applyNodePose(node, {
          x: start.x,
          y: start.y,
          rotation: (Math.atan2(targetEnd.y - start.y, targetEnd.x - start.x) * 180) / Math.PI,
          length: Math.max(4, distance(start, targetEnd)),
        });
      }

      function bowRigNodes(node) {
        const rig = normalizeBowRig(node?.bowRig);
        if (!rig) return null;
        const center = state.nodes.find((item) => item.id === rig.centerId);
        const upper = state.nodes.find((item) => item.id === rig.upperId);
        const lower = state.nodes.find((item) => item.id === rig.lowerId);
        const stringUpper =
          state.nodes.find((item) => item.id === rig.stringUpperId) ||
          state.nodes.find((item) => item.id === rig.stringId);
        const stringLower =
          state.nodes.find((item) => item.id === rig.stringLowerId) ||
          state.nodes.find((item) => item.id === rig.stringId);
        if (!center || !upper || !lower || !stringUpper || !stringLower) return null;
        return {
          rig,
          center,
          upper,
          lower,
          stringUpper,
          stringLower,
          control: isBowStringControlNode(node) ? node : null,
        };
      }

      function bowRigNodesForNode(node) {
        if (!node) return null;
        if (isBowStringControlNode(node)) {
          const direct = bowRigNodes(node);
          return direct ? { ...direct, control: node } : null;
        }
        const control = state.nodes.find((candidate) => {
          if (!isBowStringControlNode(candidate)) return false;
          const rig = normalizeBowRig(candidate.bowRig);
          if (!rig) return false;
          return [
            candidate.id,
            rig.centerId,
            rig.upperId,
            rig.lowerId,
            rig.stringUpperId,
            rig.stringLowerId,
            rig.stringId,
          ].includes(node.id);
        });
        if (!control) return null;
        const resolved = bowRigNodes(control);
        return resolved ? { ...resolved, control } : null;
      }

      function isBowRigNode(node) {
        return Boolean(bowRigNodesForNode(node));
      }

      function worldBoneLength(pose) {
        return Math.max(4, distance({ x: pose.worldX, y: pose.worldY }, endPoint(pose)));
      }

      function projectPointToLength(origin, target, length, fallbackAngle = 0) {
        const dx = target.x - origin.x;
        const dy = target.y - origin.y;
        const current = Math.hypot(dx, dy);
        if (current <= 0.001) {
          return {
            x: origin.x + Math.cos(fallbackAngle) * length,
            y: origin.y + Math.sin(fallbackAngle) * length,
          };
        }
        const scale = length / current;
        return {
          x: origin.x + dx * scale,
          y: origin.y + dy * scale,
        };
      }

      function setNodePoseTransient(node, patch) {
        poseOverrides.set(node.id, {
          x: patch.x ?? node.x,
          y: patch.y ?? node.y,
          rotation: patch.rotation ?? node.rotation,
          length: patch.length ?? node.length,
          scaleX: patch.scaleX ?? node.scaleX,
          scaleY: patch.scaleY ?? node.scaleY,
        });
      }

      function bowCenterWorld(nodes) {
        return endPoint(worldPose(nodes.center));
      }

      function bowAxes(angle) {
        const rad = (angle * Math.PI) / 180;
        return {
          body: { x: Math.cos(rad), y: Math.sin(rad) },
          pull: { x: -Math.sin(rad), y: Math.cos(rad) },
        };
      }

      function bowLocalToWorld(centerWorld, angle, local) {
        const axes = bowAxes(angle);
        return {
          x: centerWorld.x + axes.pull.x * (local.x || 0) + axes.body.x * (local.y || 0),
          y: centerWorld.y + axes.pull.y * (local.x || 0) + axes.body.y * (local.y || 0),
        };
      }

      function bowWorldToLocal(centerWorld, angle, world) {
        const axes = bowAxes(angle);
        const offset = { x: world.x - centerWorld.x, y: world.y - centerWorld.y };
        return {
          x: dotVector(offset, axes.pull),
          y: dotVector(offset, axes.body),
        };
      }

      function ensureBowRigModel(controlNode) {
        const nodes = bowRigNodes(controlNode);
        if (!nodes) return null;
        const { center, upper, lower, control } = nodes;
        const controlLocal = BowRigController.enrichPose(
          control,
          isBindingMode() ? getRestLocalPose(control) : getLocalPose(control),
        );
        const rig =
          (controlLocal?.bowPoseSerialized
            ? BowRigController.rigFromPose(control, controlLocal)
            : normalizeBowRig({
                ...nodes.rig,
                groupRotation: null,
                angle: null,
                upperLength: null,
                lowerLength: null,
                controlBaseX: null,
                controlBaseY: null,
                pull: 0,
              })) || nodes.rig;
        if (!rig) return null;
        const centerWorld = endPoint(worldPose(center));
        const upperTip = endPoint(worldPose(upper));
        const lowerTip = endPoint(worldPose(lower));
        const controlPose = worldPose(control);
        const controlPoint = { x: controlPose.worldX, y: controlPose.worldY };
        if (!Number.isFinite(Number(rig.groupRotation))) {
          rig.groupRotation =
            (Math.atan2(upperTip.y - centerWorld.y, upperTip.x - centerWorld.x) * 180) / Math.PI;
        }
        rig.angle = rig.groupRotation;
        if (!Number.isFinite(Number(rig.upperLength)) || rig.upperLength <= 4) {
          rig.upperLength = Math.max(4, distance(centerWorld, upperTip));
        }
        if (!Number.isFinite(Number(rig.lowerLength)) || rig.lowerLength <= 4) {
          rig.lowerLength = Math.max(4, distance(centerWorld, lowerTip));
        }
        if (!Number.isFinite(Number(rig.controlBaseX)) || !Number.isFinite(Number(rig.controlBaseY))) {
          const local = bowWorldToLocal(centerWorld, rig.groupRotation, controlPoint);
          rig.controlBaseX = local.x;
          rig.controlBaseY = local.y;
        }
        if (!Number.isFinite(Number(rig.pull))) rig.pull = 0;
        controlNode.bowRig = normalizeBowRig(rig);
        return { ...nodes, rig: controlNode.bowRig, control };
      }

      function syncBowRigFromModel(controlNode) {
        const nodes = ensureBowRigModel(controlNode);
        if (!nodes) return false;
        const { rig, center, upper, lower, stringUpper, stringLower, control } = nodes;
        const centerWorld = bowCenterWorld(nodes);
        const bend = (rig.pull || 0) * rig.bodyInfluence;
        const upperTip = bowLocalToWorld(centerWorld, rig.groupRotation, { x: bend, y: rig.upperLength });
        const lowerTip = bowLocalToWorld(centerWorld, rig.groupRotation, { x: bend, y: -rig.lowerLength });
        const controlPoint = bowLocalToWorld(centerWorld, rig.groupRotation, {
          x: (rig.controlBaseX || 0) + (rig.pull || 0),
          y: rig.controlBaseY || 0,
        });
        applyBoneBetweenWorldPoints(upper, centerWorld, upperTip, false);
        applyBoneBetweenWorldPoints(lower, centerWorld, lowerTip, false);
        applyBoneBetweenWorldPoints(control, centerWorld, controlPoint, false);
        applyBoneBetweenWorldPoints(stringUpper, upperTip, controlPoint, false);
        applyBoneBetweenWorldPoints(stringLower, controlPoint, lowerTip, false);
        return true;
      }

      function syncAllBowRigs() {
        state.nodes.filter((node) => isBowStringControlNode(node)).forEach((node) => {
          syncBowRigFromModel(node);
        });
      }

      function moveBowRigRigid(nodes, deltaWorld) {
        if (!nodes?.center) return false;
        const centerOrigin = drag?.startPoses?.[nodes.center.id]?.origin || {
          x: worldPose(nodes.center).worldX,
          y: worldPose(nodes.center).worldY,
        };
        moveBoneRigid(nodes.center, deltaWorld, centerOrigin);
        if (!isBindingMode()) upsertKeyframe(nodes.center, snapshotNode(nodes.center));
        syncBowRigFromModel(nodes.control);
        BowRigController.persistKeyframe(nodes.control);
        return true;
      }

      function findBowRigPiece(nodes) {
        if (!nodes) return null;
        return pieceNodes().find((piece) => {
          const ids = new Set(piece.attachment?.skinBoneIds || []);
          return ids.has(nodes.upper.id) && ids.has(nodes.lower.id);
        }) || null;
      }

      function findLegacyWeaponNodeForBowPiece(piece) {
        if (!piece?.attachment) return null;
        const pieceWorldCenter = pieceCenter(piece);
        const candidates = state.nodes
          .filter((node) => isWeaponNode(node) && node.id !== piece.id)
          .map((node) => ({
            node,
            distance: distance(pieceWorldCenter, pieceCenter(node)),
          }))
          .sort((a, b) => a.distance - b.distance);
        return candidates[0]?.node || null;
      }

      function replaceLegacyWeaponNodeWithBowRig(legacyWeapon, centerBone, piece) {
        if (!legacyWeapon || !centerBone || !piece || legacyWeapon.id === piece.id) return;
        state.nodes
          .filter((node) => node.parentId === legacyWeapon.id)
          .forEach((node) => reparentNodePreserveWorld(node, centerBone.id));
        if ((state.timelines[legacyWeapon.id] || []).length) {
          state.timelines[centerBone.id] = cloneTimelineKeys(state.timelines[legacyWeapon.id]);
        }
        delete state.timelines[legacyWeapon.id];
        state.actions.forEach((action) => {
          if ((action.timelines?.[legacyWeapon.id] || []).length) {
            action.timelines[centerBone.id] = cloneTimelineKeys(action.timelines[legacyWeapon.id]);
          }
          if (action.timelines) delete action.timelines[legacyWeapon.id];
        });
        state.nodes.forEach((node) => {
          if (node.attachment?.skinBoneIds?.includes(legacyWeapon.id)) {
            node.attachment.skinBoneIds = node.attachment.skinBoneIds
              .map((id) => (id === legacyWeapon.id ? centerBone.id : id))
              .filter((id, index, list) => list.indexOf(id) === index);
          }
          if (node.attachment?.chainTo === legacyWeapon.id) {
            node.attachment.chainTo = centerBone.id;
          }
        });
        state.nodes = state.nodes.filter((node) => node.id !== legacyWeapon.id);
      }

      function ensureBowRigPieceRestPart(nodes) {
        const piece = findBowRigPiece(nodes);
        if (!piece?.attachment?.restPart || !nodes?.center) return;
        const resolved = resolveRestPartTransform(piece.attachment.restPart, false) || piece.attachment.restPart;
        const centerRest = restWorldPose(nodes.center);
        const local = localFromWorldByParentPose(centerRest, { x: resolved.x, y: resolved.y });
        piece.attachment.restPart = {
          ...piece.attachment.restPart,
          parentBoneId: nodes.center.id,
          x: local.x,
          y: local.y,
          rotation: (resolved.rotation || 0) - centerRest.worldRotation,
        };
      }

      function syncBowRigStringsFromControl(nodes) {
        return nodes?.control ? syncBowRigFromModel(nodes.control) : false;
      }

      function moveBowRigBodyTip(nodes, which, targetWorld) {
        if (!nodes?.control) return false;
        const model = ensureBowRigModel(nodes.control);
        if (!model) return false;
        const centerWorld = bowCenterWorld(model);
        model.rig.groupRotation =
          (Math.atan2(targetWorld.y - centerWorld.y, targetWorld.x - centerWorld.x) * 180) / Math.PI;
        model.rig.angle = model.rig.groupRotation;
        nodes.control.bowRig = normalizeBowRig(model.rig);
        const moved = syncBowRigFromModel(nodes.control);
        BowRigController.persistKeyframe(nodes.control);
        return moved;
      }

      function handleBowRigDrag(node, dragType, point) {
        const nodes = bowRigNodesForNode(node);
        if (!nodes || !["origin", "bone", "end"].includes(dragType)) return false;
        const deltaWorld = { x: point.x - drag.start.x, y: point.y - drag.start.y };
        if (node.id === nodes.control.id) {
          if (isBindingMode()) {
            const model = ensureBowRigModel(nodes.control);
            if (!model) return false;
            const centerWorld = bowCenterWorld(model);
            const controlLocal = bowWorldToLocal(centerWorld, model.rig.groupRotation, point);
            model.rig.controlBaseX = controlLocal.x;
            model.rig.controlBaseY = controlLocal.y;
            model.rig.pull = 0;
            nodes.control.bowRig = normalizeBowRig(model.rig);
            syncBowRigFromModel(nodes.control);
            return true;
          }
          return moveBowStringControl(nodes.control, point);
        }
        if (dragType === "bone") return moveBowRigRigid(nodes, deltaWorld);
        if (node.id === nodes.center.id) return moveBowRigRigid(nodes, deltaWorld);
        if (node.id === nodes.upper.id) {
          return dragType === "end" ? moveBowRigBodyTip(nodes, "upper", point) : moveBowRigRigid(nodes, deltaWorld);
        }
        if (node.id === nodes.lower.id) {
          return dragType === "end" ? moveBowRigBodyTip(nodes, "lower", point) : moveBowRigRigid(nodes, deltaWorld);
        }
        if (node.id === nodes.stringUpper.id) {
          return dragType === "origin" ? moveBowRigBodyTip(nodes, "upper", point) : moveBowStringControl(nodes.control, point);
        }
        if (node.id === nodes.stringLower.id) {
          return dragType === "end" ? moveBowRigBodyTip(nodes, "lower", point) : moveBowStringControl(nodes.control, point);
        }
        return false;
      }

      function isBowStringControlNode(node) {
        return node?.role === "bow-string-control" && node?.bowRig?.type === "string-control";
      }

      function moveBowStringControl(node, targetWorld) {
        const nodes = ensureBowRigModel(node);
        if (!nodes) return false;
        const centerWorld = bowCenterWorld(nodes);
        const baseWorld = bowLocalToWorld(centerWorld, nodes.rig.groupRotation, {
          x: nodes.rig.controlBaseX || 0,
          y: nodes.rig.controlBaseY || 0,
        });
        const pullAxis = bowAxes(nodes.rig.groupRotation).pull;
        const projected = dotVector(
          { x: targetWorld.x - baseWorld.x, y: targetWorld.y - baseWorld.y },
          pullAxis,
        );
        nodes.rig.pull = Math.max(-nodes.rig.maxPull, Math.min(nodes.rig.maxPull, projected));
        node.bowRig = normalizeBowRig(nodes.rig);
        const moved = syncBowRigFromModel(node);
        BowRigController.persistKeyframe(node);
        return moved;
      }

      function createBowRigFromSelectedPiece() {
        if (!isBindingMode()) setWorkspaceMode("binding");
        const piece = selectedPieceNode();
        if (!piece?.attachment?.image) {
          toast("Select a bow piece first");
          return;
        }
        const sourceImage = warriorImages[piece.attachment.image];
        if (!sourceImage?.complete) {
          toast("Bow image is still loading");
          return;
        }
        try {
          const baseName = String(piece.name || "bow").replace(/\s+/g, "_");
          const split = splitBowImageLayers(sourceImage);
          const originalLayer = Number(piece.attachment.layer) || 20;
          const restPart = cloneRestPartForPiece(piece);
          const legacyWeapon = findLegacyWeaponNodeForBowPiece(piece);
          const carrier = (() => {
            if (legacyWeapon?.parentId) {
              return state.nodes.find((node) => node.id === legacyWeapon.parentId && !node.attachment) || null;
            }
            const selected = selectedNode();
            return selected &&
              selected.id !== piece.id &&
              selected.id !== legacyWeapon?.id &&
              !selected.attachment
              ? selected
              : null;
          })();
          const carrierPose = carrier ? worldPose(carrier) : null;
          const centerPoint = imagePixelToRestWorld(restPart, split.size, split.bodyStats.centerX, split.bodyStats.centerY);
          const upperTip = imagePixelToRestWorld(restPart, split.size, split.bodyStats.centerX, split.bodyStats.minY);
          const lowerTip = imagePixelToRestWorld(restPart, split.size, split.bodyStats.centerX, split.bodyStats.maxY);
          const stringCenter = imagePixelToRestWorld(restPart, split.size, split.stringStats.centerX, split.stringStats.centerY);
          const bowAxis = normalizeVector({
            x: upperTip.x - centerPoint.x,
            y: upperTip.y - centerPoint.y,
          });
          const anchorLength = Math.max(6, Math.min(18, distance(upperTip, lowerTip) * 0.05));
          const centerStart = {
            x: centerPoint.x - bowAxis.x * anchorLength,
            y: centerPoint.y - bowAxis.y * anchorLength,
          };
          const centerBone = createBindingBone(
            `${baseName}_center`,
            centerStart,
            centerPoint,
            "#d6a15d",
            "bow-center",
            carrier,
            carrierPose,
          );
          const centerPose = poseFromNodeAndParent(centerBone, carrierPose);
          const restPartLocalToCenter = localFromWorldByParentPose(centerPose, {
            x: restPart.x || 0,
            y: restPart.y || 0,
          });
          const upperBone = createBindingBone(
            `${baseName}_upper`,
            centerPoint,
            upperTip,
            "#e0b26d",
            "bow-upper",
            centerBone,
            centerPose,
          );
          const lowerBone = createBindingBone(
            `${baseName}_lower`,
            centerPoint,
            lowerTip,
            "#c79258",
            "bow-lower",
            centerBone,
            centerPose,
          );
          const stringUpperBone = createBindingBone(
            `${baseName}_string_upper`,
            upperTip,
            stringCenter,
            "#7ab8ff",
            "bow-string-upper",
            centerBone,
            centerPose,
          );
          const stringControl = createBindingBone(
            `${baseName}_string_center`,
            stringCenter,
            {
              x: stringCenter.x - bowAxis.y * Math.max(10, split.size.width * restPart.scale * 0.1),
              y: stringCenter.y + bowAxis.x * Math.max(10, split.size.width * restPart.scale * 0.1),
            },
            "#7ab8ff",
            "bow-string-control",
            centerBone,
            centerPose,
          );
          const stringLowerBone = createBindingBone(
            `${baseName}_string_lower`,
            stringCenter,
            lowerTip,
            "#7ab8ff",
            "bow-string-lower",
            centerBone,
            centerPose,
          );
          stringControl.bowRig = normalizeBowRig({
            type: "string-control",
            centerId: centerBone.id,
            upperId: upperBone.id,
            lowerId: lowerBone.id,
            stringUpperId: stringUpperBone.id,
            stringLowerId: stringLowerBone.id,
            groupRotation:
              (Math.atan2(upperTip.y - centerPoint.y, upperTip.x - centerPoint.x) * 180) / Math.PI,
            angle: (Math.atan2(upperTip.y - centerPoint.y, upperTip.x - centerPoint.x) * 180) / Math.PI,
            upperLength: Math.max(4, distance(centerPoint, upperTip)),
            lowerLength: Math.max(4, distance(centerPoint, lowerTip)),
            controlBaseX: bowWorldToLocal(
              centerPoint,
              (Math.atan2(upperTip.y - centerPoint.y, upperTip.x - centerPoint.x) * 180) / Math.PI,
              stringCenter,
            ).x,
            controlBaseY: bowWorldToLocal(
              centerPoint,
              (Math.atan2(upperTip.y - centerPoint.y, upperTip.x - centerPoint.x) * 180) / Math.PI,
              stringCenter,
            ).y,
            pull: 0,
            maxPull: Math.max(24, split.bodyStats.height * restPart.scale * 1.15),
            bodyInfluence: 0.5,
          });
          state.nodes.push(centerBone, upperBone, lowerBone, stringUpperBone, stringLowerBone, stringControl);
          state.timelines[centerBone.id] = [];
          state.timelines[upperBone.id] = [];
          state.timelines[lowerBone.id] = [];
          state.timelines[stringUpperBone.id] = [];
          state.timelines[stringLowerBone.id] = [];
          state.timelines[stringControl.id] = [snapshotNode(stringControl)];

          piece.name = `${baseName}_rig`;
          piece.role = "bow-rig";
          piece.attachment = normalizeAttachment({
            ...piece.attachment,
            image: piece.attachment.image,
            layer: originalLayer,
            fullSkin: true,
            segments: false,
            chainTo: null,
            lower: null,
            skinBoneIds: [upperBone.id, lowerBone.id, stringUpperBone.id, stringLowerBone.id],
            restPart: {
              ...restPart,
              parentBoneId: centerBone.id,
              x: restPartLocalToCenter.x,
              y: restPartLocalToCenter.y,
              rotation: (restPart.rotation || 0) - centerPose.worldRotation,
              partId: piece.id,
            },
          });
          replaceLegacyWeaponNodeWithBowRig(legacyWeapon, centerBone, piece);
          state.selectedPieceNodeId = piece.id;
          state.selectedNodeId = stringControl.id;
          state.selectedKey = null;
          dynamicScarves.clear();
          renderAll();
          toast("Bow rig created.");
        } catch (error) {
          toast(error instanceof Error ? error.message : String(error));
        }
      }

      function promptArrowRigImageFile() {
        if (!isBindingMode()) setWorkspaceMode("binding");
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/png,image/jpeg,image/webp";
        input.addEventListener(
          "change",
          async () => {
            const file = input.files?.[0];
            if (!file) return;
            try {
              await createArrowRigFromFile(file);
            } catch (error) {
              toast(error instanceof Error ? error.message : String(error));
            }
          },
          { once: true },
        );
        input.click();
      }

      async function createArrowRigFromFile(file) {
        const image = await loadFileImage(file);
        const cleanName = normalizeLegAssetFilename(file.name);
        const customImageId = `${customImagePrefix}arrow-${uid("image")}`;
        registerCustomImage(customImageId, file.name, `${legAssetPrefix}${cleanName}`, { image });
        const imageWidth = Math.max(1, image.naturalWidth || image.width || 1);
        const imageHeight = Math.max(1, image.naturalHeight || image.height || 1);
        const baseName = String(file.name || "arrow")
          .replace(/\.[^.]+$/, "")
          .trim()
          .replace(/\s+/g, "_") || "arrow";
        const scale = Math.min(1, 140 / Math.max(imageWidth, imageHeight));
        const horizontal = imageWidth >= imageHeight;
        const boneLength = Math.max(12, (horizontal ? imageWidth : imageHeight) * scale);
        const center = { x: 420, y: 330 };
        const halfLength = boneLength * 0.5;
        const startWorld = horizontal
          ? { x: center.x - halfLength, y: center.y }
          : { x: center.x, y: center.y - halfLength };
        const endWorld = horizontal
          ? { x: center.x + halfLength, y: center.y }
          : { x: center.x, y: center.y + halfLength };
        const arrowBone = createBindingBone(
          `${baseName}_arrow_bone`,
          startWorld,
          endWorld,
          "#d8d2bd",
          "arrow",
          null,
          null,
        );
        const arrowPiece = createGeneratedPieceNode(
          `${baseName}_arrow`,
          customImageId,
          {
            x: -boneLength * 0.5,
            y: 0,
            scale,
            rotation: 0,
            anchorX: 0.5,
            anchorY: 0.5,
            parentBoneId: arrowBone.id,
          },
          24 + pieceNodes().length,
          [arrowBone.id],
        );
        arrowPiece.role = "arrow-piece";
        arrowBone.bindPose = normalizeBindPose(arrowBone);
        state.nodes.push(arrowBone, arrowPiece);
        state.timelines[arrowBone.id] = [];
        state.timelines[arrowPiece.id] = [];
        state.arrowVisibilityTracks[arrowPiece.id] = [];
        state.arrowParentTracks[arrowPiece.id] = [];
        state.selectedPieceNodeId = arrowPiece.id;
        state.selectedNodeId = arrowBone.id;
        state.selectedKey = null;
        dynamicScarves.clear();
        renderAll();
        toast("Arrow rig created.");
      }

      function promptSlashFxRigImageFile() {
        if (!isBindingMode()) setWorkspaceMode("binding");
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/png,image/jpeg,image/webp";
        input.addEventListener(
          "change",
          async () => {
            const file = input.files?.[0];
            if (!file) return;
            try {
              await createSlashFxRigFromFile(file);
            } catch (error) {
              toast(error instanceof Error ? error.message : String(error));
            }
          },
          { once: true },
        );
        input.click();
      }

      async function createSlashFxRigFromFile(file) {
        const fxContext = slashEffectContext();
        const image = await loadFileImage(file);
        const cleanName = normalizeLegAssetFilename(file.name);
        const customImageId = `${customImagePrefix}slash-fx-${uid("image")}`;
        registerCustomImage(customImageId, file.name, `${legAssetPrefix}${cleanName}`, { image });
        const imageWidth = Math.max(1, image.naturalWidth || image.width || 1);
        const imageHeight = Math.max(1, image.naturalHeight || image.height || 1);
        const baseName = String(file.name || "slash_fx")
          .replace(/\.[^.]+$/, "")
          .trim()
          .replace(/\s+/g, "_") || "slash_fx";
        const scale = Math.min(1.3, 180 / Math.max(imageWidth, imageHeight));
        const horizontal = imageWidth >= imageHeight;
        const boneLength = Math.max(12, (horizontal ? imageWidth : imageHeight) * scale);
        const center = { x: 420, y: 330 };
        const halfLength = boneLength * 0.5;
        const startWorld = horizontal
          ? { x: center.x - halfLength, y: center.y }
          : { x: center.x, y: center.y - halfLength };
        const endWorld = horizontal
          ? { x: center.x + halfLength, y: center.y }
          : { x: center.x, y: center.y + halfLength };
        const slashFxBone = createBindingBone(
          `${baseName}_slash_fx_bone`,
          startWorld,
          endWorld,
          "#f0efe7",
          "slash-fx",
          null,
          null,
        );
        const slashFxPiece = createGeneratedPieceNode(
          `${baseName}_slash_fx`,
          customImageId,
          {
            x: -boneLength * 0.5,
            y: 0,
            scale,
            rotation: 0,
            anchorX: 0.5,
            anchorY: 0.5,
            parentBoneId: slashFxBone.id,
          },
          24 + pieceNodes().length,
          [slashFxBone.id],
        );
        slashFxPiece.role = "slash-fx-piece";
        slashFxBone.bindPose = normalizeBindPose(slashFxBone);
        state.nodes.push(slashFxBone, slashFxPiece);
        state.timelines[slashFxBone.id] = [];
        state.timelines[slashFxPiece.id] = [];
        state.slashFxVisibilityTracks[slashFxPiece.id] = [];
        state.slashFxParentTracks[slashFxPiece.id] = [];
        state.selectedPieceNodeId = slashFxPiece.id;
        state.selectedNodeId = slashFxBone.id;
        state.selectedKey = null;
        dynamicScarves.clear();
        renderAll();
        toast(`Created ${fxContext.label}.`);
      }

      function deleteSelectedPiece() {
        const piece = selectedPieceNode();
        if (!piece) return;
        detachRigidChildren(piece.id, "piece");
        if (piece.role === "arrow-piece") delete state.arrowVisibilityTracks[piece.id];
        if (piece.role === "arrow-piece") delete state.arrowParentTracks[piece.id];
        if (piece.role === "slash-fx-piece") delete state.slashFxVisibilityTracks[piece.id];
        if (piece.role === "slash-fx-piece") delete state.slashFxParentTracks[piece.id];
        if (piece.role === "slash-fx-piece") delete state.slashFxActionHiddenMap[piece.id];
        if (piece.role === "piece") {
          state.nodes = state.nodes.filter((node) => node.id !== piece.id);
          delete state.timelines[piece.id];
          state.selectedNodeId = state.nodes[0]?.id || null;
        } else {
          piece.attachment = null;
          if (state.selectedNodeId === piece.id) state.selectedNodeId = piece.id;
        }
        state.selectedPieceNodeId = null;
        dynamicScarves.clear();
        renderAll();
        toast("Piece deleted. Bones were kept.");
      }

      function applyWeaponImage() {
        const node = selectedWeaponNode() || selectedNode();
        if (!node) return;
        const image = el.weaponImageSelect.value || "newSword";
        node.role = "sword";
        node.attachment = normalizeAttachment({
          ...createDefaultAttachment(image),
          ...(node.attachment || {}),
          image,
          layer: node.attachment?.layer ?? 20,
        });
        state.selectedNodeId = node.id;
        dynamicScarves.clear();
        renderAll();
        toast(`Weapon texture replaced: ${image}`);
      }

      function captureBindPoseFromCurrentPose() {
        state.nodes.forEach((node) => {
          node.bindPose = normalizeBindPose(getLocalPose(node));
          Object.assign(node, node.bindPose);
        });
        poseOverrides.clear();
        renderAll();
        toast("Current pose saved as bind pose.");
      }

      function resetNodesToBindPose() {
        state.nodes.forEach((node) => {
          node.bindPose = normalizeBindPose(node.bindPose || node);
          Object.assign(node, node.bindPose);
        });
        poseOverrides.clear();
        renderAll();
        toast("Reset to bind pose.");
      }

      function bindEvents() {
        ensureEditorActionButtons();
        ensureLayerOrderButtons();
        window.addEventListener("resize", resizeCanvas);
        el.addNodeBtn.addEventListener("click", () => {
          const parent = selectedNode();
          const id = uid("node");
          const node = {
            id,
            name: `node_${state.nodes.length}`,
            parentId: parent?.id || null,
            x: parent ? 0 : 420,
            y: parent ? 0 : 330,
            rotation: 0,
            length: 70,
            scaleX: 1,
            scaleY: 1,
            color: ["#35b6b4", "#e6a23c", "#77c66e", "#d96a7b", "#4d8ecf"][
              state.nodes.length % 5
            ],
          };
          node.bindPose = normalizeBindPose(node);
          state.nodes.push(node);
          bindBoneToSelectedPiece(id);
          if (isBindingMode()) state.timelines[id] = [];
          else state.timelines[id] = [{ ...snapshotNode(node), frame: state.currentFrame }];
          state.selectedNodeId = id;
          renderAll();
        });

        el.deleteNodeBtn.addEventListener("click", () => {
          const node = selectedNode();
          if (!node) return;
          detachRigidChildren(node.id, "bone");
          detachRigidChildren(node.id, "piece");
          const arrowPiece = arrowPieceForNode(node);
          const slashFxPiece = slashFxPieceForNode(node);
          if (state.nodes.length === 1) {
            toast("Keep at least one node.");
            return;
          }
          state.nodes.forEach((item) => {
            if (item.parentId === node.id) item.parentId = node.parentId;
          });
          state.nodes = state.nodes.filter((item) => item.id !== node.id);
          delete state.timelines[node.id];
          state.nodes.forEach((item) => {
            if (item.attachment?.skinBoneIds) {
              item.attachment.skinBoneIds = item.attachment.skinBoneIds.filter((id) => id !== node.id);
            }
          });
          if (arrowPiece?.id) delete state.arrowParentTracks[arrowPiece.id];
          if (arrowPiece?.id) delete state.arrowVisibilityTracks[arrowPiece.id];
          if (slashFxPiece?.id) delete state.slashFxParentTracks[slashFxPiece.id];
          if (slashFxPiece?.id) delete state.slashFxVisibilityTracks[slashFxPiece.id];
          if (slashFxPiece?.id) delete state.slashFxActionHiddenMap[slashFxPiece.id];
          if (state.selectedPieceNodeId === node.id) state.selectedPieceNodeId = null;
          state.selectedNodeId = state.nodes[0]?.id || null;
          state.selectedKey = null;
          renderAll();
        });

        el.newActionBtn.addEventListener("click", newAction);
        el.saveActionBtn.addEventListener("click", saveCurrentAction);
        el.applyIdleToActionBtn.addEventListener("click", applyIdleAnimation);
        if (el.deleteActionBtn) el.deleteActionBtn.addEventListener("click", deleteSelectedAction);
        if (el.layerUpBtn) el.layerUpBtn.addEventListener("click", () => moveSelectedPieceLayer(1));
        if (el.layerDownBtn) el.layerDownBtn.addEventListener("click", () => moveSelectedPieceLayer(-1));
        el.actionNameInput.addEventListener("change", () => {
          const action = selectedAction();
          if (!action) return;
          action.name = el.actionNameInput.value.trim() || action.name;
          renderAll();
        });
        el.keyframeBtn.addEventListener("click", () => addKeyframe());
        if (el.arrowShowBtn) el.arrowShowBtn.addEventListener("click", () => setSelectedArrowVisibilityAtCurrentFrame(true));
        if (el.arrowHideBtn) el.arrowHideBtn.addEventListener("click", () => setSelectedArrowVisibilityAtCurrentFrame(false));
        if (el.arrowResetActionVisibilityBtn) {
          el.arrowResetActionVisibilityBtn.addEventListener("click", resetSelectedArrowVisibilityForCurrentAction);
        }
        if (el.arrowBindParentBtn) {
          el.arrowBindParentBtn.addEventListener("click", () => {
            const parentId = el.arrowParentSelect?.value || null;
            if (!parentId) {
              toast("Select an arrow temp parent first.");
              return;
            }
            setSelectedArrowParentAtCurrentFrame(parentId);
          });
        }
        if (el.arrowUnbindParentBtn) {
          el.arrowUnbindParentBtn.addEventListener("click", () => setSelectedArrowParentAtCurrentFrame(null));
        }
        if (el.slashFxShowBtn) el.slashFxShowBtn.addEventListener("click", () => setSelectedSlashFxVisibilityAtCurrentFrame(true));
        if (el.slashFxHideBtn) el.slashFxHideBtn.addEventListener("click", () => setSelectedSlashFxVisibilityAtCurrentFrame(false));
        if (el.slashFxResetActionVisibilityBtn) {
          el.slashFxResetActionVisibilityBtn.addEventListener("click", resetSelectedSlashFxVisibilityForCurrentAction);
        }
        if (el.slashFxActionVisibilityBtn) {
          el.slashFxActionVisibilityBtn.addEventListener("click", toggleSelectedSlashFxHiddenForAction);
        }
        if (el.slashFxBindParentBtn) {
          el.slashFxBindParentBtn.addEventListener("click", () => {
            const parentId = el.slashFxParentSelect?.value || null;
            if (!parentId) {
              toast("Select an effect temp parent first.");
              return;
            }
            setSelectedSlashFxParentAtCurrentFrame(parentId);
          });
        }
        if (el.slashFxUnbindParentBtn) {
          el.slashFxUnbindParentBtn.addEventListener("click", () => setSelectedSlashFxParentAtCurrentFrame(null));
        }
        if (el.copyKeyframeBtn) el.copyKeyframeBtn.addEventListener("click", copyCurrentFrameKeyframes);
        if (el.pasteKeyframeBtn) el.pasteKeyframeBtn.addEventListener("click", pasteCopiedKeyframes);
        el.keySourcePrevBtn.addEventListener("click", () => {
          state.keyframeSource = "previous";
          renderStatus();
        });
        el.keySourceNextBtn.addEventListener("click", () => {
          state.keyframeSource = "next";
          renderStatus();
        });
        el.keySourceStartBtn.addEventListener("click", () => {
          state.keyframeSource = "start";
          renderStatus();
        });
        el.snapAllBtn.addEventListener("click", () => {
          state.nodes.forEach((node) => addKeyframe(node));
          toast(`Recorded all nodes at frame ${state.currentFrame + 1}`);
        });
        el.deleteKeyBtn.addEventListener("click", deleteSelectedKey);
        el.deleteFrameKeysBtn.addEventListener("click", deleteCurrentFrameKeys);
        el.keyMoveModeBtn.addEventListener("click", () => {
          state.keyMoveMode = state.keyMoveMode === "all" ? "single" : "all";
          renderStatus();
          toast(state.keyMoveMode === "all" ? "Whole-frame move: dragging one keyframe moves all keyframes in the same frame." : "Single move: only the dragged keyframe moves.");
        });

        el.playBtn.addEventListener("click", () => {
          state.playing = !state.playing;
          lastTime = performance.now();
          if (state.playing) dynamicScarves.clear();
          renderStatus();
          if (state.playing) rafId = requestAnimationFrame(tick);
        });
        el.prevFrameBtn.addEventListener("click", () => {
          state.currentFrame = clampFrame(state.currentFrame - 1);
          state.selectedKey = null;
          renderAll();
        });
        el.nextFrameBtn.addEventListener("click", () => {
          state.currentFrame = clampFrame(state.currentFrame + 1);
          state.selectedKey = null;
          renderAll();
        });
        el.frameInput.addEventListener("change", () => {
          state.currentFrame = clampFrame((Number(el.frameInput.value) || 1) - 1);
          state.selectedKey = null;
          renderAll();
        });
        el.frameInput.addEventListener("input", () => {
          state.currentFrame = clampFrame((Number(el.frameInput.value) || 1) - 1);
          state.selectedKey = null;
          renderAll();
        });
        el.fpsInput.addEventListener("change", () => {
          state.fps = Math.max(1, Math.min(120, Number(el.fpsInput.value) || 24));
          renderAll();
        });
        el.durationInput.addEventListener("change", () => {
          state.duration = Math.max(0, Math.min(1199, (Number(el.durationInput.value) || 1) - 1));
          state.currentFrame = clampFrame(state.currentFrame);
          Object.keys(state.timelines).forEach((id) => {
            state.timelines[id] = state.timelines[id].filter(
              (item) => item.frame <= state.duration,
            );
          });
          renderAll();
        });

        bindPropertyInputs();
        bindCanvas();
        bindTimelineDrag();

        el.exportBtn.addEventListener("click", downloadJson);
        el.importBtn.addEventListener("click", () => el.fileInput.click());
        import("./spine-psd-ui.mjs").then(({ setupPsdImport }) => setupPsdImport({
          applyProject(project, view) {
            const previous = structuredClone(projectData());
            const previousView = { ...state.stageView };
            const previousRenderMode = state.renderMode;
            try {
              applyProjectData(project);
              Object.assign(state.stageView, view);
              state.renderMode = "texture";
              renderAll();
            } catch (error) {
              applyProjectData(previous);
              Object.assign(state.stageView, previousView);
              state.renderMode = previousRenderMode;
              renderAll();
              throw error;
            }
          },
          notify(message) { toast(message); },
        })).catch((error) => console.error("PSD import initialization failed", error));
        el.fileInput.addEventListener("change", async () => {
          const file = el.fileInput.files[0];
          if (!file) return;
          try {
            applyProjectData(JSON.parse(await file.text()));
            renderAll();
            toast("JSON imported.");
          } catch (error) {
            toast(error.message || "Import failed");

            el.fileInput.value = "";
          }
        });
        el.copyJsonBtn.addEventListener("click", async () => {
          await navigator.clipboard.writeText(el.jsonPreview.value);
          toast("JSON copied.");
        });
        el.applyJsonBtn.addEventListener("click", () => {
          try {
            applyProjectData(JSON.parse(el.jsonPreview.value));
            renderAll();
            toast("JSON text applied.");
          } catch (error) {
            toast(error.message || "JSON parse failed");
          }
        });
        el.saveJsonFileBtn.addEventListener("click", saveProjectJsonFile);
        el.sampleBtn.addEventListener("click", loadSample);
        el.walkSampleBtn.addEventListener("click", loadSideWalkSample);
        el.newVersionSampleBtn.addEventListener("click", loadNewVersionSample);
        if (el.unitTypeSelect) {
          el.unitTypeSelect.addEventListener("change", async () => {
            const switched = await switchSpineUnitContext(el.unitTypeSelect.value);
            if (!switched) {
              syncSpineUnitSelectValue();
            }
          });
        }
        [
          el.imageCleanupEnabledInput,
          el.imageCleanupBackgroundModeSelect,
          el.imageCleanupToleranceInput,
          el.imageCleanupCustomColorInput,
          el.imageCleanupEdgeRepairInput,
          el.imageCleanupShrinkInput,
          el.imageCleanupSupersampleInput,
          el.imageCleanupCurveInput,
        ]
          .filter(Boolean)
          .forEach((input) => {
            input.addEventListener("change", syncImageCleanupStateFromInputs);
            input.addEventListener("input", syncImageCleanupStateFromInputs);
          });
        syncImageCleanupStateFromInputs();
        el.replaceMaterialBtn.addEventListener("click", () => el.materialInput.click());
        el.materialInput.addEventListener("change", () => applyMaterialReplacement(el.materialInput.files[0]));
        el.idleAnimationBtn.addEventListener("click", applyIdleAnimation);
        el.bindingModeBtn.addEventListener("click", () =>
          setWorkspaceMode(isBindingMode() ? "animation" : "binding"),
        );
        el.addWeaponBoneBtn.addEventListener("click", addWeaponBone);
        el.addRootBoneBtn.addEventListener("click", addRootBone);
        el.applyWeaponImageBtn.addEventListener("click", applyWeaponImage);
        el.addBoneFromNodeBtn.addEventListener("click", () => setBindingBoneTool("from-node"));
        el.addFreeBoneBtn.addEventListener("click", () => setBindingBoneTool("free"));
        el.captureBindPoseBtn.addEventListener("click", captureBindPoseFromCurrentPose);
        el.resetToBindPoseBtn.addEventListener("click", resetNodesToBindPose);
        if (el.autoBindUnboundBonesBtn) {
          el.autoBindUnboundBonesBtn.addEventListener("click", autoBindUnboundBonesToSelectedPiece);
        }
        el.pieceParentSelect.addEventListener("change", () => {
          const value = el.pieceParentSelect.value;
          const separator = value.indexOf(":");
          const type = separator < 0 ? null : value.slice(0, separator);
          const id = separator < 0 ? null : value.slice(separator + 1);
          if (!setPieceRigidParent(selectedPieceNode(), type, id)) toast("无法设置该父级。");
          renderAll();
        });
        el.pieceBoneSelect.addEventListener("change", renderPieceBonePicker);
        el.togglePieceBoneBindingBtn.addEventListener("click", toggleSelectedPieceBoneBinding);
        el.addPieceBtn.addEventListener("click", async () => {
          try {
            await addPieceFromLegAssetInput();
          } catch (error) {
            toast(error.message || "Adding piece failed");
          }
        });
        el.deletePieceBtn.addEventListener("click", deleteSelectedPiece);
        el.pieceXInput.addEventListener("input", () =>
          setPieceTransformPatch({ x: Number(el.pieceXInput.value) || 0 }),
        );
        el.pieceYInput.addEventListener("input", () =>
          setPieceTransformPatch({ y: Number(el.pieceYInput.value) || 0 }),
        );
        el.pieceScaleInput.addEventListener("input", () =>
          setPieceTransformPatch({ scale: Math.max(0.01, Number(el.pieceScaleInput.value) || 1) }),
        );
        el.pieceRotationInput.addEventListener("input", () =>
          setPieceTransformPatch({ rotation: Number(el.pieceRotationInput.value) || 0 }),
        );
        el.cleanSelectedPieceImageBtn?.addEventListener("click", async () => {
          try {
            await cleanupSelectedPieceImage();
          } catch (error) {
            toast(error instanceof Error ? error.message : String(error));
          }
        });
        el.slashSampleBtn.addEventListener("click", loadSideSlashSample);
        el.threeQuarterSampleBtn.addEventListener("click", loadThreeQuarterSample);
        el.viewToggleBtn.addEventListener("click", () => {
          state.renderMode = state.renderMode === "texture" ? "skeleton" : "texture";
          renderAll();
        });
        el.skeletonOverlayBtn.addEventListener("click", () => {
          state.showSkeletonOverlay = !state.showSkeletonOverlay;
          renderAll();
        });
        if (el.specialAnchorToggleBtn) {
          el.specialAnchorToggleBtn.addEventListener("click", () => {
            state.showSpecialAnchorBones = !state.showSpecialAnchorBones;
            renderAll();
          });
        }
        el.newProjectBtn.addEventListener("click", resetProject);
        el.nodeModeBtn.addEventListener("click", () => {
          state.editMode = "node";
          renderStatus();
          toast("Node move: drag joint circles. Bone lengths are preserved and children propagate recursively.");
        });
        el.boneModeBtn.addEventListener("click", () => {
          state.editMode = "bone";
          renderStatus();
          toast("Bone move: only works when dragging the middle of a bone segment. Joint circles still drag nodes.");
        });
        el.stretchModeBtn.addEventListener("click", () => {
          state.editMode = "stretch";
          renderStatus();
          toast("Bone stretch: drag one endpoint, keep the other fixed, then rotate and change length automatically.");
        });
        if (el.bindingNodeModeBtn) {
          el.bindingNodeModeBtn.addEventListener("click", () => {
            state.bindingDragMode = "node";
            renderStatus();
            toast("Binding mode: node dragging now matches animation-mode joint manipulation.");
          });
        }
        if (el.bindingPieceModeBtn) {
          el.bindingPieceModeBtn.addEventListener("click", () => {
            state.bindingDragMode = "piece";
            renderStatus();
            toast("Binding mode: only piece dragging is enabled.");
          });
        }
        if (el.bindingBoneModeBtn) {
          el.bindingBoneModeBtn.addEventListener("click", () => {
            state.bindingDragMode = "bone";
            renderStatus();
            toast("Binding mode: only bone dragging is enabled.");
          });
        }
        if (el.bindingStretchModeBtn) {
          el.bindingStretchModeBtn.addEventListener("click", () => {
            state.bindingDragMode = "stretch";
            renderStatus();
            toast("Binding mode: only bone stretching is enabled.");
          });
        }
      }

      function bindPropertyInputs() {
        el.nodeNameInput.addEventListener("input", () =>
          setNodePatch({ name: el.nodeNameInput.value || "node" }),
        );
        el.parentSelect.addEventListener("change", () =>
          setNodePatch({ parentId: el.parentSelect.value || null }),
        );
        if (el.independentBoneSelect) {
          el.independentBoneSelect.addEventListener("change", () => {
            if (!el.independentBoneSelect.value) return;
            state.selectedNodeId = el.independentBoneSelect.value;
            state.selectedKey = null;
            renderAll();
          });
        }
        el.xInput.addEventListener("change", () => setNodePatch({ x: Number(el.xInput.value) || 0 }));
        el.yInput.addEventListener("change", () => setNodePatch({ y: Number(el.yInput.value) || 0 }));
        el.rotationInput.addEventListener("change", () =>
          setNodePatch({ rotation: Number(el.rotationInput.value) || 0 }),
        );
        el.lengthInput.addEventListener("change", () =>
          setNodePatch({ length: Math.max(4, Number(el.lengthInput.value) || 80) }),
        );
        el.scaleXInput.addEventListener("change", () =>
          setNodePatch({ scaleX: Math.max(0.05, Number(el.scaleXInput.value) || 1) }),
        );
        el.scaleYInput.addEventListener("change", () =>
          setNodePatch({ scaleY: Math.max(0.05, Number(el.scaleYInput.value) || 1) }),
        );
        el.xInput.addEventListener("input", () => setNodePatch({ x: Number(el.xInput.value) || 0 }));
        el.yInput.addEventListener("input", () => setNodePatch({ y: Number(el.yInput.value) || 0 }));
        el.rotationInput.addEventListener("input", () =>
          setNodePatch({ rotation: Number(el.rotationInput.value) || 0 }),
        );
        el.lengthInput.addEventListener("input", () =>
          setNodePatch({ length: Math.max(4, Number(el.lengthInput.value) || 80) }),
        );
        el.scaleXInput.addEventListener("input", () =>
          setNodePatch({ scaleX: Math.max(0.05, Number(el.scaleXInput.value) || 1) }),
        );
        el.scaleYInput.addEventListener("input", () =>
          setNodePatch({ scaleY: Math.max(0.05, Number(el.scaleYInput.value) || 1) }),
        );
        el.colorInput.addEventListener("input", () => setNodePatch({ color: el.colorInput.value }));
        el.attachmentImageSelect.addEventListener("change", () => {
          const image = el.attachmentImageSelect.value;
          if (!image) {
            setAttachmentPatch(null);
            return;
          }
          const currentAttachment = attachmentEditNode()?.attachment || {};
          setAttachmentPatch({
            ...createDefaultAttachment(image),
            ...currentAttachment,
            image,
            imageVariants: [image, ...attachmentImageVariants(currentAttachment)],
          });
        });
        el.attachmentVariantAddBtn?.addEventListener("click", () => {
          addAttachmentVariant(el.attachmentImageSelect.value);
        });
        el.attachmentVariantImportBtn?.addEventListener("click", async () => {
          try {
            await importAttachmentVariantFromLegAssetInput();
          } catch (error) {
            toast(error.message || "贴图导入失败");
          }
        });
        el.attachmentVariantBrowseBtn?.addEventListener("click", () => {
          el.attachmentVariantFileInput?.click();
        });
        el.attachmentVariantFileInput?.addEventListener("change", async () => {
          const file = el.attachmentVariantFileInput.files?.[0];
          if (!file) return;
          try {
            await importAttachmentVariantFromFile(file);
          } catch (error) {
            toast(error.message || "贴图导入失败");
          } finally {
            el.attachmentVariantFileInput.value = "";
          }
        });
        el.attachmentVariantDefaultBtn?.addEventListener("click", () => {
          setAttachmentDefaultImage(el.attachmentVariantSelect.value);
        });
        el.attachmentVariantRemoveBtn?.addEventListener("click", () => {
          removeAttachmentVariant(el.attachmentVariantSelect.value);
        });
        el.attachmentImageKeySetBtn?.addEventListener("click", () => {
          setAttachmentImageKeyAtCurrentFrame(el.attachmentImageKeySelect.value);
        });
        el.attachmentImageKeyDeleteBtn?.addEventListener("click", () => {
          deleteAttachmentImageKeyAtCurrentFrame();
        });
        el.attachmentOffsetXInput.addEventListener("change", () =>
          setAttachmentPatch({ offsetX: Number(el.attachmentOffsetXInput.value) || 0 }),
        );
        el.attachmentOffsetYInput.addEventListener("change", () =>
          setAttachmentPatch({ offsetY: Number(el.attachmentOffsetYInput.value) || 0 }),
        );
        el.attachmentWidthInput.addEventListener("change", () =>
          setAttachmentPatch({ width: Math.max(1, Number(el.attachmentWidthInput.value) || 48) }),
        );
        el.attachmentLengthScaleInput.addEventListener("change", () =>
          setAttachmentPatch({
            lengthScale: Math.max(0.1, Number(el.attachmentLengthScaleInput.value) || 1),
          }),
        );
        el.attachmentRotationInput.addEventListener("change", () =>
          setAttachmentPatch({ rotationOffset: Number(el.attachmentRotationInput.value) || 0 }),
        );
        el.attachmentAlphaInput.addEventListener("change", () =>
          setAttachmentPatch({
            alpha: Math.max(0, Math.min(1, Number(el.attachmentAlphaInput.value) || 0)),
          }),
        );
        el.attachmentLayerInput.addEventListener("change", () =>
          setAttachmentPatch({ layer: Number(el.attachmentLayerInput.value) || 0 }),
        );
        el.attachmentAnchorXInput.addEventListener("change", () =>
          setAttachmentPatch({
            anchorX: Math.max(0, Math.min(1, Number(el.attachmentAnchorXInput.value) || 0)),
          }),
        );
        el.attachmentSegmentsInput.addEventListener("change", () =>
          setAttachmentPatch({ segments: el.attachmentSegmentsInput.checked }),
        );
        el.attachmentReverseInput.addEventListener("change", () =>
          setAttachmentPatch({ reverse: el.attachmentReverseInput.checked }),
        );
        el.attachmentScarfEnabledInput.addEventListener("change", () =>
          setAttachmentPatch({ scarfEnabled: el.attachmentScarfEnabledInput.checked }),
        );
        el.attachmentScarfSplitInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfSplit: clampNumber(el.attachmentScarfSplitInput.value, 0.05, 0.95, 0.52),
          }),
        );
        el.attachmentScarfRootXInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfRootX: clampNumber(el.attachmentScarfRootXInput.value, 0, 1, 0.52),
          }),
        );
        el.attachmentScarfRootYInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfRootY: clampNumber(el.attachmentScarfRootYInput.value, 0, 1, 0.6),
          }),
        );
        el.attachmentScarfTipXInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfLength: clampNumber(el.attachmentScarfTipXInput.value, 0.05, 2, 0.55),
          }),
        );
        el.attachmentScarfTipYInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfAngle: Number(el.attachmentScarfTipYInput.value) || 0,
          }),
        );
        el.attachmentScarfStiffnessInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfStiffness: clampNumber(el.attachmentScarfStiffnessInput.value, 0, 1, 0.06),
          }),
        );
        el.attachmentScarfDampingInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfDamping: clampNumber(el.attachmentScarfDampingInput.value, 0, 0.99, 0.84),
          }),
        );
        el.attachmentScarfGravityInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfGravity: Number(el.attachmentScarfGravityInput.value) || 0,
          }),
        );
        el.attachmentScarfWaveInput.addEventListener("change", () =>
          setAttachmentPatch({
            scarfWave: Math.max(0, Number(el.attachmentScarfWaveInput.value) || 0),
          }),
        );
        el.attachmentHemEnabledInput.addEventListener("change", () =>
          setAttachmentPatch({ hemEnabled: el.attachmentHemEnabledInput.checked }),
        );
        el.attachmentHemXInput.addEventListener("change", () =>
          setAttachmentPatch({ hemX: clampNumber(el.attachmentHemXInput.value, 0, 1, 0.5) }),
        );
        el.attachmentHemYInput.addEventListener("change", () =>
          setAttachmentPatch({ hemY: clampNumber(el.attachmentHemYInput.value, 0, 1, 0.68) }),
        );
        el.attachmentHemLengthInput.addEventListener("change", () =>
          setAttachmentPatch({
            hemLength: clampNumber(el.attachmentHemLengthInput.value, 0.05, 2, 0.75),
          }),
        );
        el.attachmentHemAngleInput.addEventListener("change", () =>
          setAttachmentPatch({ hemAngle: Number(el.attachmentHemAngleInput.value) || 0 }),
        );
      }

      function bindCanvas() {
        el.stage.style.cursor = "grab";
        const startDrag = (event) => {
          if (event.type === "mousedown" && window.PointerEvent) return;
          if (drag && drag.type !== "key") return;
          if (event.button !== undefined && event.button !== 0) return;
          const screenPoint = stageScreenPoint(event);
          const point = canvasPoint(event);
          updateStagePointerWorld(point);
          if (handleBindingBoneToolClick(point)) {
            event.preventDefault();
            return;
          }
          const hit = hitTest(point);
          if (!hit) {
            event.preventDefault();
            drag = {
              type: "viewport-pan",
              start: point,
              startScreen: screenPoint,
              startStageView: { ...state.stageView },
              hasMoved: false,
            };
            if (event.pointerId !== undefined && el.stage.setPointerCapture) {
              el.stage.setPointerCapture(event.pointerId);
            }
            el.stage.style.cursor = "grabbing";
            return;
          }
          event.preventDefault();
          poseOverrides.clear();
          if (hit.piece?.id) {
            state.selectedPieceNodeId = hit.piece.id;
          }
          if (hit.type === "piece" || hit.type === "piece-scale" || hit.type === "piece-rotate") {
            state.selectedPieceNodeId = hit.node.id;
          }
          if (isBindingMode() && hit.type === "bone" && !isBowRigNode(hit.node) && !isTransformLockedNode(hit.node)) {
            detachBoneFromParentPreserveWorld(hit.node);
          }
          state.selectedNodeId = hit.node.id;
          state.selectedKey = null;
          const pose = worldPose(hit.node);
          const end = endPoint(pose);
          const pieceStartTransform = hit.type.startsWith("piece") ? pieceTransform(hit.node) : null;
          const pieceCenterPoint = hit.type.startsWith("piece") ? pieceCenter(hit.node) : null;
          drag = {
            type: hit.type,
            nodeId: hit.node.id,
            jointId: hit.jointId,
            start: point,
            startScreen: screenPoint,
            hasMoved: false,
            startWorldOrigin: { x: pose.worldX, y: pose.worldY },
            startWorldEnd: { x: end.x, y: end.y },
            startPieceTransform: pieceStartTransform,
            startPieceCenter: pieceCenterPoint,
            startPieceDistance: pieceCenterPoint ? Math.max(1, distance(point, pieceCenterPoint)) : 1,
            startPieceAngle: pieceCenterPoint
              ? (Math.atan2(point.y - pieceCenterPoint.y, point.x - pieceCenterPoint.x) * 180) / Math.PI
              : 0,
            startPoses: captureWorldPoses(),
            touched: new Set([hit.node.id]),
          };
          if (event.pointerId !== undefined && el.stage.setPointerCapture) {
            el.stage.setPointerCapture(event.pointerId);
          }
          renderAll();
        };

        const moveDrag = (event) => {
          if (event.type === "mousemove" && window.PointerEvent) return;
          const screenPoint = stageScreenPoint(event);
          const point = canvasPoint(event);
          updateStagePointerWorld(point);
          if (!drag) {
            el.stage.style.cursor = hitTest(point) ? "grab" : "grab";
            return;
          }
          event.preventDefault();
          if (drag.type === "viewport-pan") {
            const deltaX = screenPoint.x - drag.startScreen.x;
            const deltaY = screenPoint.y - drag.startScreen.y;
            if (!drag.hasMoved && Math.hypot(deltaX, deltaY) < 3) {
              return;
            }
            drag.hasMoved = true;
            state.stageView.x = drag.startStageView.x + deltaX;
            state.stageView.y = drag.startStageView.y + deltaY;
            el.stage.style.cursor = "grabbing";
            renderDragFrame();
            return;
          }
          const node = state.nodes.find((item) => item.id === drag.nodeId);
          if (!node) return;
          if (
            ((["piece", "piece-scale", "piece-rotate"].includes(drag.type) && isPieceTransformLocked(node)) ||
              ([
                "origin",
                "bone",
                "end",
                "stretch-origin",
                "stretch-end",
                "arrow-piece-bone",
                "slash-fx-piece-bone",
              ].includes(drag.type) &&
                isTransformLockedNode(node)))
          ) {
            renderDragFrame();
            return;
          }
          const moveDistance = Math.hypot(screenPoint.x - drag.startScreen.x, screenPoint.y - drag.startScreen.y);
          if (!drag.hasMoved && moveDistance < 3) {
            return;
          }
          drag.hasMoved = true;
          if (isBowRigNode(node) && ["origin", "bone", "end"].includes(drag.type)) {
            handleBowRigDrag(node, drag.type, point);
            renderDragFrame();
            return;
          }
          if (drag.type === "origin") {
            if (handleBindingJointDrag(node, drag.type, point)) {
              renderDragFrame();
              return;
            }
            solveGenericJointDrag(drag.jointId, point);
          }
          if (drag.type === "bone" || drag.type === "arrow-piece-bone" || drag.type === "slash-fx-piece-bone") {
            moveBoneRigid(
              node,
              { x: point.x - drag.start.x, y: point.y - drag.start.y },
              drag.startWorldOrigin,
            );
          }
          if (drag.type === "piece") {
            movePieceByDrag(node, { x: point.x - drag.start.x, y: point.y - drag.start.y });
          }
          if (drag.type === "piece-scale") {
            scalePieceByDrag(node, point);
          }
          if (drag.type === "piece-rotate") {
            rotatePieceByDrag(node, point);
          }
          if (drag.type === "stretch-origin" || drag.type === "stretch-end") {
            stretchBoneEndpoint(node, drag.type, point);
          }
          if (drag.type === "end") {
            if (handleBindingJointDrag(node, drag.type, point)) {
              renderDragFrame();
              return;
            }
            solveGenericJointDrag(drag.jointId, point);
          }
          renderDragFrame();
        };

        const endDrag = (event) => {
          if (event.type === "mouseup" && window.PointerEvent) return;
          commitActiveDrag();
          if (event.pointerId !== undefined && el.stage.releasePointerCapture) {
            el.stage.releasePointerCapture(event.pointerId);
          }
        };

        const handleWheel = (event) => {
          event.preventDefault();
          const screenPoint = stageScreenPoint(event);
          updateStagePointerWorld(worldFromScreen(screenPoint));
          const zoomFactor = Math.exp(-event.deltaY * 0.0015);
          zoomStageAtScreenPoint(screenPoint, state.stageView.zoom * zoomFactor);
          renderDragFrame();
        };

        const handlePointerLeave = () => {
          if (drag?.type === "viewport-pan") return;
          updateStagePointerWorld(null);
        };

        el.stage.addEventListener("pointerdown", startDrag);
        el.stage.addEventListener("pointermove", moveDrag);
        el.stage.addEventListener("pointerup", endDrag);
        el.stage.addEventListener("pointerleave", handlePointerLeave);
        el.stage.addEventListener("mousedown", startDrag);
        el.stage.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("mousemove", moveDrag);
        window.addEventListener("mouseup", endDrag);
      }

      function commitActiveDrag() {
        if (!drag || drag.type === "key") return;
        if (drag.type === "viewport-pan") {
          drag = null;
          el.stage.style.cursor = "grab";
          renderAll();
          return;
        }
        if (!drag.hasMoved) {
          drag = null;
          poseOverrides.clear();
          el.stage.style.cursor = "grab";
          renderAll();
          return;
        }
        const pieceDrag = drag.type.startsWith("piece");
        if (!pieceDrag) persistTouchedNodes();
        const activeNode = state.nodes.find((node) => node.id === drag.nodeId);
        if (activeNode) {
          if (pieceDrag) {
            state.selectedPieceNodeId = activeNode.id;
            state.selectedKey = null;
            toast("Piece adjusted. Bone binding position was not changed.");
          } else if (isBindingMode()) {
            state.selectedKey = null;
            toast(`Updated bind pose for ${drag.touched?.size || 1} nodes.`);
          } else {
            state.selectedKey = { nodeId: activeNode.id, frame: state.currentFrame };
            toast(`Recorded ${drag.touched?.size || 1} nodes at frame ${state.currentFrame + 1}.`);
          }
        }
        drag = null;
        poseOverrides.clear();
        el.stage.style.cursor = "grab";
        renderAll();
      }

      function captureFullSkinWorldSnapshots() {
        return state.nodes
          .filter((node) => node?.attachment?.fullSkin && node.attachment.restPart)
          .map((node) => {
            const resolved = resolveRestPartTransform(node.attachment.restPart, false);
            if (!resolved) return null;
            return {
              nodeId: node.id,
              x: Number(resolved.x) || 0,
              y: Number(resolved.y) || 0,
              rotation: Number(resolved.rotation) || 0,
            };
          })
          .filter(Boolean);
      }

      function restoreFullSkinWorldSnapshots(snapshots) {
        if (!Array.isArray(snapshots) || !snapshots.length) return;
        snapshots.forEach((snapshot) => {
          const node = state.nodes.find((item) => item.id === snapshot.nodeId);
          const restPart = node?.attachment?.restPart;
          if (!restPart) return;
          node.attachment.restPart = setResolvedRestPartTransform(
            restPart,
            {
              x: snapshot.x,
              y: snapshot.y,
              rotation: snapshot.rotation,
            },
            false,
          );
        });
      }

      function persistTouchedNodes() {
        if (!drag?.touched) return;
        const preserveFullSkinWorld =
          isBindingMode() && state.bindingDragMode === "node" ? captureFullSkinWorldSnapshots() : null;
        const touchedNodes = state.nodes.filter((node) => drag.touched?.has(node.id));
        touchedNodes.forEach((node) => {
          if (isBindingMode()) {
            node.bindPose = normalizeBindPose(node);
            Object.assign(node, node.bindPose);
          } else {
            upsertKeyframe(node);
          }
        });
        if (preserveFullSkinWorld) restoreFullSkinWorldSnapshots(preserveFullSkinWorld);
        snapshotAllBowRigsAtCurrentFrame();
      }

      function bindTimelineDrag() {
        document.addEventListener("pointermove", (event) => {
          if (!drag || drag.type !== "key") return;
          const delta = Math.round((event.clientX - drag.startX) / frameWidth);
          const nextFrame = clampFrame(drag.sourceFrame + delta);
          const entries = drag.keyEntries || [];
          if (!entries.length) return;
          const occupied = entries.some(({ nodeId, keyframe }) =>
            (state.timelines[nodeId] || []).some((item) => item !== keyframe && item.frame === nextFrame),
          );
          if (!occupied) {
            entries.forEach(({ keyframe }) => {
              keyframe.frame = nextFrame;
            });
            state.currentFrame = nextFrame;
            state.selectedKey = { nodeId: drag.nodeId, frame: nextFrame };
            [...new Set(entries.map((entry) => entry.nodeId))].forEach((nodeId) => {
              state.timelines[nodeId]?.sort((a, b) => a.frame - b.frame);
            });
            renderAll();
          }
        });
        document.addEventListener("pointerup", () => {
          commitActiveDrag();
          if (drag?.type === "key") drag = null;
        });
        el.tracksViewport.addEventListener("pointerdown", (event) => {
          if (event.target !== el.tracks && !event.target.classList.contains("frame-ruler")) return;
          state.currentFrame = clampFrame(frameFromPointer(event, el.tracksViewport));
          state.selectedKey = null;
          renderAll();
        });
      }

      function tick(now) {
        if (!state.playing) return;
        const elapsed = (now - lastTime) / 1000;
        lastTime = now;
        state.currentFrame += elapsed * state.fps;
        if (state.currentFrame > state.duration) state.currentFrame = 0;
        state.currentFrame = Math.round(state.currentFrame * 100) / 100;
        el.frameInput.value = Math.round(state.currentFrame) + 1;
        renderTimeStatus();
        renderPlaybackFrame();
        rafId = requestAnimationFrame(tick);
      }

      bindEvents();
      initMotionTracking().catch((error) => motionStatus(`跟踪模块加载失败：${error.message}`, "error"));
      resizeCanvas();
      const params = new URLSearchParams(window.location.search);
      if (params.get("sample") === "new") {
        loadNewVersionSample();
      } else if (params.get("sample") === "walk") {
        loadSideWalkSample();
      } else {
        loadInitialSpineUnitProject();
      }
    
