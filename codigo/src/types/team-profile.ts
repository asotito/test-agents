type TeamProfileContent = {
  technicalId: string;
  displayName: string;
  agentValidated: boolean;
  functionSummary: string;
  limitations: string;
};

export type DraftTeamProfile = TeamProfileContent & {
  approvalStatus: 'draft';
};

export type ApprovedTeamProfile = TeamProfileContent & {
  approvalStatus: 'approved';
  humanName: string;
  role: string;
  description: string;
};

export type TeamProfile = DraftTeamProfile | ApprovedTeamProfile;
