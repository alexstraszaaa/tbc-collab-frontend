export interface IParticipant {
  registrationId: number;
  userId: number;
  userName: string;
  userEmail: string;
  registeredAt: string;
  cancelledAt: string | null;
  position: number;
  status: string;
}

export interface IPagedParticipants {
  participants: IParticipant[];
  totalItems: number;
}