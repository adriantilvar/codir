import { createAgent } from "@flue/runtime";

export default createAgent(() => ({
  model: "openai/gpt-5.4-nano",
  instructions: 'Tell a funny "hello world" engineering joke.',
}));
