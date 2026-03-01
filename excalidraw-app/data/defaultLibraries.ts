/**
 * Pre-bundled libraries that are automatically loaded into the user's library
 * on first launch (when IndexedDB has no saved library data).
 *
 * Libraries included:
 *  - Software Architecture (Youri Tjang)
 *  - IT Logos (Pierre Clainchard)
 *  - Software Logos (drwnio)
 *  - System Design Components (Rohan Pithadiya)
 *  - Azure Cloud Services Icons (Youri Tjang)
 *  - Awesome Icons (ferminrp)
 *
 * All libraries are under the MIT License:
 * https://github.com/excalidraw/excalidraw-libraries/blob/main/LICENSE
 */

import { restoreLibraryItems } from "@excalidraw/excalidraw/data/restore";

import type { LibraryItems } from "@excalidraw/excalidraw/types";
import type { ImportedDataState } from "@excalidraw/excalidraw/data/types";

import softwareArchitectureRaw from "../libraries/software-architecture.excalidrawlib";
import itLogosRaw from "../libraries/it-logos.excalidrawlib";
import softwareLogosRaw from "../libraries/software-logos.excalidrawlib";
import systemDesignRaw from "../libraries/system-design-components.excalidrawlib";
import azureRaw from "../libraries/azure-cloud-services.excalidrawlib";
import awesomeIconsRaw from "../libraries/awesome-icons.excalidrawlib";

type RawLib = {
  version: 1 | 2;
  library?: ImportedDataState["libraryItems"];
  libraryItems?: ImportedDataState["libraryItems"];
};

function extractItems(raw: RawLib): ImportedDataState["libraryItems"] {
  if (raw.version === 2) {
    return raw.libraryItems ?? [];
  }
  // version 1 uses "library" key
  return raw.library ?? [];
}

export function getDefaultLibraryItems(): LibraryItems {
  const sources: RawLib[] = [
    softwareArchitectureRaw as RawLib,
    itLogosRaw as RawLib,
    softwareLogosRaw as RawLib,
    systemDesignRaw as RawLib,
    azureRaw as RawLib,
    awesomeIconsRaw as RawLib,
  ];

  return sources.flatMap((raw) =>
    restoreLibraryItems(extractItems(raw), "published"),
  );
}
