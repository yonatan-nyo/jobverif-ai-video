import { Img, staticFile } from "remotion";

type ScreenName =
  | "splash"
  | "onboarding"
  | "login"
  | "home"
  | "search"
  | "analysis-loading"
  | "analysis-safe"
  | "analysis-scam"
  | "company-profile"
  | "community"
  | "profile";

const screenFiles: Record<ScreenName, string> = {
  splash: "splash.png",
  onboarding: "onboarding.png",
  login: "login.png",
  home: "home.png",
  search: "search.png",
  "analysis-loading": "analysis-loading.png",
  "analysis-safe": "analysis-safe.png",
  "analysis-scam": "analysis-scam.png",
  "company-profile": "company-profile.png",
  community: "community.png",
  profile: "profile.png",
};

export const Logo = ({ size = "md" }: { size?: "md" | "lg" }) => {
  const large = size === "lg";

  return (
    <div className="flex items-center gap-4">
      <div
        className={`grid place-items-center rounded-[18px] bg-gradient-to-br from-[#5ebbff] to-[#013186] text-white shadow-lg shadow-blue-900/20 ${
          large ? "h-24 w-24 text-[54px]" : "h-14 w-14 text-[32px]"
        }`}
      >
        ✓
      </div>
      <div className={`font-black tracking-[0.02em] text-[#013186] ${large ? "text-[58px]" : "text-[26px]"}`}>
        JOBVERIF<span className="text-[#5ebbff]">.AI</span>
      </div>
    </div>
  );
};

export const FigmaScreen = ({ name }: { name: ScreenName }) => {
  return (
    <div className="relative h-[1180px] w-[542px] overflow-hidden rounded-[54px] bg-white shadow-[0_36px_90px_rgba(1,49,134,0.26)] ring-[10px] ring-slate-950">
      <Img
        alt={`${name} screen`}
        className="h-full w-full object-cover object-top"
        src={staticFile(`screenshots/${screenFiles[name]}`)}
      />
    </div>
  );
};

export const SplashScreen = () => <FigmaScreen name="splash" />;
export const OnboardingScreen = () => <FigmaScreen name="onboarding" />;
export const LoginScreen = () => <FigmaScreen name="login" />;
export const HomeScreen = () => <FigmaScreen name="home" />;
export const SearchScreen = () => <FigmaScreen name="search" />;
export const LoadingAnalysisScreen = () => <FigmaScreen name="analysis-loading" />;
export const ResultScreen = () => <FigmaScreen name="analysis-safe" />;
export const ScamResultScreen = () => <FigmaScreen name="analysis-scam" />;
export const CompanyProfileScreen = () => <FigmaScreen name="company-profile" />;
export const CommunityScreen = () => <FigmaScreen name="community" />;
export const ProfileScreen = () => <FigmaScreen name="profile" />;
