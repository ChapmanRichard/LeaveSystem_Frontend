export type LeaveType = 'Annual' | 'Sick' | 'Personal' | 'Compensatory';

export type LeaveStatus = 'Draft' | 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';

export type LeaveAction = 'submit' | 'approve' | 'reject' | 'cancel' | 'reopen';

export type AppRole = 'employee' | 'manager' | 'admin';

export interface LeaveRequest {
  id: string;
  applicantId: string;
  status: LeaveStatus;
}

export interface LeaveTransitionRule {
  from: LeaveStatus;
  action: LeaveAction;
  to: LeaveStatus;
  allowedRoles: AppRole[];
}
