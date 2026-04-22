import type { AppRole, LeaveAction, LeaveRequest, LeaveStatus, LeaveTransitionRule } from './types';

export const LEAVE_TRANSITION_RULES: LeaveTransitionRule[] = [
  { from: 'Draft', action: 'submit', to: 'Pending', allowedRoles: ['employee'] },
  { from: 'Pending', action: 'approve', to: 'Approved', allowedRoles: ['manager'] },
  { from: 'Pending', action: 'reject', to: 'Rejected', allowedRoles: ['manager'] },
  { from: 'Pending', action: 'cancel', to: 'Cancelled', allowedRoles: ['employee'] },
  { from: 'Rejected', action: 'reopen', to: 'Draft', allowedRoles: ['employee'] },
];

export const canTransitionLeave = (currentStatus: LeaveStatus, action: LeaveAction, role: AppRole): boolean => {
  return LEAVE_TRANSITION_RULES.some((rule) => rule.from === currentStatus && rule.action === action && rule.allowedRoles.includes(role));
};

export const getNextLeaveStatus = (currentStatus: LeaveStatus, action: LeaveAction): LeaveStatus | null => {
  const matched = LEAVE_TRANSITION_RULES.find((rule) => rule.from === currentStatus && rule.action === action);

  return matched?.to ?? null;
};

export const canEditLeave = (request: LeaveRequest, role: AppRole, operatorId: string): boolean => {
  if (role !== 'employee') {
    return false;
  }

  return request.applicantId === operatorId && (request.status === 'Draft' || request.status === 'Rejected');
};

export const canDeleteLeave = (request: LeaveRequest, role: AppRole, operatorId: string): boolean => {
  if (role !== 'employee') {
    return false;
  }

  return request.applicantId === operatorId && request.status === 'Draft';
};
