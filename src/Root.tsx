import "./index.css";
import { Composition } from "remotion";
import { AppShowcaseVideo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={AppShowcaseVideo}
        durationInFrames={5490}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
