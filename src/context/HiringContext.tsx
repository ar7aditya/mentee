import React, { createContext, useContext, useState, ReactNode } from "react";

export enum HiringDecision {
  FullTimeOffer = "full_time_offer",
  TalentPipeline = "talent_pipeline",
  DidNotMeet = "did_not_meet",
  Pending = "pending",
}

export interface HiringCandidateDecision {
  menteeId: string;
  menteeName: string;
  decision: HiringDecision;
  reason: string;
  decisionMadeBy: string;
  decisionDate: string;
  notes: string;
  offerDetails?: {
    position: string;
    salary?: string;
    startDate: string;
  };
}

interface HiringContextType {
  decisions: HiringCandidateDecision[];
  addDecision: (decision: HiringCandidateDecision) => void;
  updateDecision: (menteeId: string, decision: HiringCandidateDecision) => void;
  getDecision: (menteeId: string) => HiringCandidateDecision | undefined;
  getAllDecisions: () => HiringCandidateDecision[];
}

const HiringContext = createContext<HiringContextType | undefined>(undefined);

export const HiringProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [decisions, setDecisions] = useState<HiringCandidateDecision[]>([]);

  const addDecision = (decision: HiringCandidateDecision) => {
    setDecisions((prev) => [...prev, decision]);
  };

  const updateDecision = (
    menteeId: string,
    decision: HiringCandidateDecision,
  ) => {
    setDecisions((prev) =>
      prev.map((d) => (d.menteeId === menteeId ? decision : d)),
    );
  };

  const getDecision = (menteeId: string) => {
    return decisions.find((d) => d.menteeId === menteeId);
  };

  const getAllDecisions = () => {
    return decisions;
  };

  return (
    <HiringContext.Provider
      value={{
        decisions,
        addDecision,
        updateDecision,
        getDecision,
        getAllDecisions,
      }}
    >
      {children}
    </HiringContext.Provider>
  );
};

export const useHiring = (): HiringContextType => {
  const context = useContext(HiringContext);
  if (!context) {
    throw new Error("useHiring must be used within HiringProvider");
  }
  return context;
};

export default HiringProvider;
