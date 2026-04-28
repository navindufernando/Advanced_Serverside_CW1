export const PERMISSIONS = {
  READ_ALUMNI: 'read:alumni',
  READ_ANALYTICS: 'read:analytics',
  READ_ALUMNI_OF_DAY: 'read:alumni_of_day',
  WRITE_ALUMNI: 'write:alumni'
};

export const CLIENT_PROFILES = {
  analytics_dashboard: {
    name: 'Analytics Dashboard',
    permissions: [PERMISSIONS.READ_ALUMNI, PERMISSIONS.READ_ANALYTICS],
    description: 'University analytics dashboard — can view alumni data and analytics charts'
  },
  ar_app: {
    name: 'Mobile AR App',
    permissions: [PERMISSIONS.READ_ALUMNI_OF_DAY],
    description: 'Augmented reality client — can only view the Alumni of the Day'
  },
  full_access: {
    name: 'Full Access',
    permissions: [
      PERMISSIONS.READ_ALUMNI,
      PERMISSIONS.READ_ANALYTICS,
      PERMISSIONS.READ_ALUMNI_OF_DAY,
      PERMISSIONS.WRITE_ALUMNI
    ],
    description: 'Full API access — all read and write operations'
  }
};

export const ENDPOINT_PERMISSIONS = {
  'GET /api/v1/alumni-of-the-day': [PERMISSIONS.READ_ALUMNI_OF_DAY],
  'GET /api/v1/analytics/alumni': [PERMISSIONS.READ_ALUMNI],
  'GET /api/v1/analytics/alumni/:id': [PERMISSIONS.READ_ALUMNI],
  'GET /api/v1/analytics/skills-gap': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/employment-sectors': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/job-titles': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/top-employers': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/certifications': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/courses-trend': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/degree-distribution': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/overview': [PERMISSIONS.READ_ANALYTICS],
  'GET /api/v1/analytics/export/:format': [PERMISSIONS.READ_ANALYTICS]
};

export function hasPermission(grantedPermissions, requiredPermissions) {
  if (!requiredPermissions || requiredPermissions.length === 0) return true;
  if (!grantedPermissions || grantedPermissions.length === 0) return false;
  return requiredPermissions.some(p => grantedPermissions.includes(p));
}

export default { PERMISSIONS, CLIENT_PROFILES, ENDPOINT_PERMISSIONS, hasPermission };