import type { JSX } from "react";

import {
  ROUNDNESS,
  TEXT_ALIGN,
  VERTICAL_ALIGN,
  getFontString,
  getLineHeight,
} from "@excalidraw/common";
import type { Mutable } from "@excalidraw/common/utility-types";
import { measureText, newElement, newTextElement } from "@excalidraw/element";
import type { ExcalidrawElement } from "@excalidraw/element/types";

import type { TranslationKeys } from "../i18n";
import type { UIAppState } from "../types";

import {
  ApiIcon,
  DataPipelineIcon,
  DatabaseIcon,
  DeploymentIcon,
  GpuComputeIcon,
  MicroservicesIcon,
  ModelTrainingIcon,
  MonitoringIcon,
  NeuralNetworkIcon,
  SecurityIcon,
} from "./icons";

export type AIToolkitItemId =
  | "neuralNetwork"
  | "database"
  | "api"
  | "microservices"
  | "gpuCompute"
  | "dataPipeline"
  | "modelTraining"
  | "deployment"
  | "monitoring"
  | "security";

export type AIToolkitItem = {
  id: AIToolkitItemId;
  labelKey: TranslationKeys;
  icon: JSX.Element;
};

export const AI_TOOLKIT_ITEMS: readonly AIToolkitItem[] = [
  {
    id: "neuralNetwork",
    labelKey: "toolBar.aiToolkit_neuralNetwork",
    icon: NeuralNetworkIcon,
  },
  {
    id: "database",
    labelKey: "toolBar.aiToolkit_database",
    icon: DatabaseIcon,
  },
  {
    id: "api",
    labelKey: "toolBar.aiToolkit_api",
    icon: ApiIcon,
  },
  {
    id: "microservices",
    labelKey: "toolBar.aiToolkit_microservices",
    icon: MicroservicesIcon,
  },
  {
    id: "gpuCompute",
    labelKey: "toolBar.aiToolkit_gpuCompute",
    icon: GpuComputeIcon,
  },
  {
    id: "dataPipeline",
    labelKey: "toolBar.aiToolkit_dataPipeline",
    icon: DataPipelineIcon,
  },
  {
    id: "modelTraining",
    labelKey: "toolBar.aiToolkit_modelTraining",
    icon: ModelTrainingIcon,
  },
  {
    id: "deployment",
    labelKey: "toolBar.aiToolkit_deployment",
    icon: DeploymentIcon,
  },
  {
    id: "monitoring",
    labelKey: "toolBar.aiToolkit_monitoring",
    icon: MonitoringIcon,
  },
  {
    id: "security",
    labelKey: "toolBar.aiToolkit_security",
    icon: SecurityIcon,
  },
];

const MIN_NODE_SIZE = {
  width: 180,
  height: 52,
};

const NODE_PADDING = {
  x: 24,
  y: 14,
};

const getNodeDimensions = ({
  label,
  fontSize,
  fontFamily,
}: {
  label: string;
  fontSize: UIAppState["currentItemFontSize"];
  fontFamily: UIAppState["currentItemFontFamily"];
}) => {
  const lineHeight = getLineHeight(fontFamily);
  const metrics = measureText(
    label,
    getFontString({ fontFamily, fontSize }),
    lineHeight,
  );

  return {
    width: Math.max(
      MIN_NODE_SIZE.width,
      Math.ceil(metrics.width + NODE_PADDING.x * 2),
    ),
    height: Math.max(
      MIN_NODE_SIZE.height,
      Math.ceil(metrics.height + NODE_PADDING.y * 2),
    ),
  };
};

export const createAIToolkitElements = ({
  label,
  appState,
}: {
  label: string;
  appState: UIAppState;
}): ExcalidrawElement[] => {
  const { width, height } = getNodeDimensions({
    label,
    fontSize: appState.currentItemFontSize,
    fontFamily: appState.currentItemFontFamily,
  });

  const roundness =
    appState.currentItemRoundness === "round"
      ? { type: ROUNDNESS.ADAPTIVE_RADIUS }
      : null;

  const container = newElement({
    type: "rectangle",
    x: 0,
    y: 0,
    width,
    height,
    strokeColor: appState.currentItemStrokeColor,
    backgroundColor: appState.currentItemBackgroundColor,
    fillStyle: appState.currentItemFillStyle,
    strokeWidth: appState.currentItemStrokeWidth,
    strokeStyle: appState.currentItemStrokeStyle,
    roughness: appState.currentItemRoughness,
    opacity: appState.currentItemOpacity,
    roundness,
  });

  const textElement = newTextElement({
    x: width / 2,
    y: height / 2,
    text: label,
    fontSize: appState.currentItemFontSize,
    fontFamily: appState.currentItemFontFamily,
    textAlign: TEXT_ALIGN.CENTER,
    verticalAlign: VERTICAL_ALIGN.MIDDLE,
    containerId: container.id,
    strokeColor: appState.currentItemStrokeColor,
    backgroundColor: "transparent",
    fillStyle: appState.currentItemFillStyle,
    strokeWidth: appState.currentItemStrokeWidth,
    strokeStyle: appState.currentItemStrokeStyle,
    roughness: appState.currentItemRoughness,
    opacity: appState.currentItemOpacity,
  });

  (container as Mutable<ExcalidrawElement>).boundElements = [
    { type: "text", id: textElement.id },
  ];

  return [container, textElement];
};
