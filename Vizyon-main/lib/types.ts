export type ScreenType =
    | "landing"
    | "login"
    | "signup"
    | "profiling"
    | "dashboard"
    | "planner"
    | "progress"
    | "profile"
    | "scholarships"
    | "universities"
    | "university-detail"

export type NavigateFunction = (screen: ScreenType, params?: { id?: string }) => void