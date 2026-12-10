import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setConcurrency(null); // auto: one tab per CPU core
Config.setChromiumOpenGlRenderer("swangle");
// Local browser fallback (cloud dev container). On your laptop Remotion downloads its own.
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
