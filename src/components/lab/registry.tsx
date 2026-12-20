import { lazy, type ComponentType, type LazyExoticComponent } from "react";

type Sample = LazyExoticComponent<ComponentType>;

/** Live sample components, code-split so each page only loads what it shows. */
export const sampleComponents: Record<string, Sample> = {
  "product-configurator": lazy(() =>
    import("./ProductConfigurator").then((module) => ({ default: module.ProductConfigurator })),
  ),
  "voxel-builder": lazy(() =>
    import("./VoxelBuilder").then((module) => ({ default: module.VoxelBuilder })),
  ),
  "project-galaxy": lazy(() =>
    import("./ProjectGalaxy").then((module) => ({ default: module.ProjectGalaxy })),
  ),
  "orbit-patch": lazy(() =>
    import("./OrbitPatch").then((module) => ({ default: module.OrbitPatch })),
  ),
  "gravity-well": lazy(() =>
    import("./GravityWell").then((module) => ({ default: module.GravityWell })),
  ),
  "shard-siege": lazy(() =>
    import("./ShardSiege").then((module) => ({ default: module.ShardSiege })),
  ),
  "pulse-dash": lazy(() => import("./PulseDash").then((module) => ({ default: module.PulseDash }))),
  "economy-tuner": lazy(() =>
    import("./EconomyTuner").then((module) => ({ default: module.EconomyTuner })),
  ),
  "research-agent": lazy(() =>
    import("./ResearchAgent").then((module) => ({ default: module.ResearchAgent })),
  ),
  "voice-receptionist": lazy(() =>
    import("./VoiceReceptionist").then((module) => ({ default: module.VoiceReceptionist })),
  ),
  "saas-dashboard": lazy(() =>
    import("./SaasDashboard").then((module) => ({ default: module.SaasDashboard })),
  ),
  "habit-app": lazy(() => import("./HabitApp").then((module) => ({ default: module.HabitApp }))),
  "pipeline-autopilot": lazy(() =>
    import("./PipelineAutopilot").then((module) => ({ default: module.PipelineAutopilot })),
  ),
  "performance-rescue": lazy(() =>
    import("./PerformanceRescue").then((module) => ({ default: module.PerformanceRescue })),
  ),
  "prototype-to-production": lazy(() =>
    import("@/components/home/RescueLab").then((module) => ({
      default: () => <module.RescueLab index="01" />,
    })),
  ),
};

/** Samples that render their own full-width section instead of sitting in the stage frame. */
export const fullBleedSamples = new Set(["prototype-to-production"]);
