import { Img, staticFile } from "remotion";

type ScreenName =
  | "splash"
  | "onboarding"
  | "login"
  | "home"
  | "search"
  | "job-results"
  | "analysis-loading"
  | "analysis-safe"
  | "analysis-scam"
  | "company-profile"
  | "community"
  | "report-form-1"
  | "report-form-2"
  | "report-success"
  | "profile";

const screenFiles: Record<ScreenName, string> = {
  splash: "splash.png",
  onboarding: "onboarding.png",
  login: "login.png",
  home: "home.png",
  search: "search.png",
  "job-results": "job-results.png",
  "analysis-loading": "analysis-loading.png",
  "analysis-safe": "analysis-safe.png",
  "analysis-scam": "analysis-scam.png",
  "company-profile": "company-profile.png",
  community: "community.png",
  "report-form-1": "report-form-1.png",
  "report-form-2": "report-form-2.png",
  "report-success": "report-success.png",
  profile: "profile.png",
};

export const Logo = ({ size = "md" }: { size?: "md" | "lg" }) => {
  const large = size === "lg";

  return (
    <Img
      alt="Jobverif.AI logo"
      className={large ? "h-[120px] w-auto" : "h-[50px] w-auto"}
      src={staticFile("screenshots/logo-jobverif-ai.png")}
    />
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

export const FigmaScrollableScreen = ({
  name,
  y = 0,
}: {
  name: ScreenName;
  y?: number;
}) => {
  return (
    <div className="relative h-[1180px] w-[542px] overflow-hidden rounded-[54px] bg-white shadow-[0_36px_90px_rgba(1,49,134,0.26)] ring-[10px] ring-slate-950">
      <Img
        alt={`${name} screen`}
        className="w-full object-top"
        src={staticFile(`screenshots/${screenFiles[name]}`)}
        style={{ transform: `translateY(${y}px)` }}
      />
    </div>
  );
};

export const SplashScreen = () => <FigmaScreen name="splash" />;
export const OnboardingScreen = () => <FigmaScreen name="onboarding" />;
export const LoginScreen = () => <FigmaScreen name="login" />;
export const HomeScreen = () => <FigmaScreen name="home" />;
export const SearchScreen = () => <FigmaScreen name="search" />;
export const JobResultsScreen = () => <FigmaScreen name="job-results" />;
export const LoadingAnalysisScreen = () => <FigmaScreen name="analysis-loading" />;
export const ResultScreen = () => <FigmaScreen name="analysis-safe" />;
export const ScamResultScreen = () => <FigmaScreen name="analysis-scam" />;
export const CompanyProfileScreen = () => <FigmaScreen name="company-profile" />;
export const CommunityScreen = () => <FigmaScreen name="community" />;
export const ReportFormOneScreen = ({ y = 0 }: { y?: number }) => (
  <FigmaScrollableScreen name="report-form-1" y={y} />
);
export const ReportFormTwoScreen = ({ y = 0 }: { y?: number }) => (
  <FigmaScrollableScreen name="report-form-2" y={y} />
);
export const ReportSuccessScreen = ({ y = 0 }: { y?: number }) => (
  <FigmaScrollableScreen name="report-success" y={y} />
);
export const ProfileScreen = () => <FigmaScreen name="profile" />;
