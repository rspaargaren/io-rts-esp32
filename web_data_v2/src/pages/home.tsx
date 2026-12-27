import { Devices } from "./devices";
import { Log } from "./log";

export function Home() {
  return (
    <div class="home-split">
      <div class="home-split-panel">
        <Devices />
      </div>
      <div class="home-split-panel">
        <Log />
      </div>
    </div>
  );
}
