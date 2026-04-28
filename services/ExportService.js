import analyticsService from "./AnalyticsService.js";

class ExportService {
  // Generates CSV string from alumni data
  async generateAlumniCSV(filters = {}) {
    const alumni = await analyticsService.getExportData(filters);

    const headers = [
      "ID",
      "First Name",
      "Last Name",
      "Email",
      "Current Job Title",
      "Current Company",
      "LinkedIn",
      "Degrees",
      "Certifications",
      "Licences",
      "Professional Courses",
      "Employment History",
    ];

    const rows = alumni.map((a) => {
      const p = a.profile || {};
      return [
        a.id,
        this._escapeCSV(a.first_name),
        this._escapeCSV(a.last_name),
        this._escapeCSV(a.email),
        this._escapeCSV(p.current_job_title || ""),
        this._escapeCSV(p.current_company || ""),
        this._escapeCSV(p.linkedin_url || ""),
        this._escapeCSV((a.degrees || []).map((d) => d.title).join("; ")),
        this._escapeCSV(
          (a.certifications || []).map((c) => c.title).join("; ")
        ),
        this._escapeCSV((a.licences || []).map((l) => l.title).join("; ")),
        this._escapeCSV(
          (a.professionalCourses || []).map((c) => c.title).join("; ")
        ),
        this._escapeCSV(
          (a.employments || [])
            .map(
              (e) =>
                `${e.job_title} at ${e.company}${
                  e.is_current ? " (current)" : ""
                }`
            )
            .join("; ")
        ),
      ].join(",");
    });

    return [headers.join(","), ...rows].join("\n");
  }

  //Generates the skills gap CSV
  async generateSkillsGapCSV(filters = {}) {
    const data = await analyticsService.getSkillsGap(filters);
    let csv = "Category,Title,Count\n";

    (data.certifications || []).forEach((c) => {
      csv += `Certification,${this._escapeCSV(c.title)},${c.count}\n`;
    });
    (data.courses || []).forEach((c) => {
      csv += `Professional Course,${this._escapeCSV(c.title)},${c.count}\n`;
    });
    (data.licences || []).forEach((l) => {
      csv += `Licence,${this._escapeCSV(l.title)},${l.count}\n`;
    });

    return csv;
  }

  //Generates the employment analytics CSV
  async generateEmploymentCSV(filters = {}) {
    const [sectors, titles, employers] = await Promise.all([
      analyticsService.getEmploymentBySector(filters),
      analyticsService.getTopJobTitles(filters),
      analyticsService.getTopEmployers(20, filters),
    ]);

    let csv = "Category,Name,Count\n";
    sectors.forEach((s) => {
      csv += `Industry/Company,${this._escapeCSV(s.company)},${s.count}\n`;
    });
    titles.forEach((t) => {
      csv += `Job Title,${this._escapeCSV(t.job_title)},${t.count}\n`;
    });
    employers.forEach((e) => {
      csv += `Top Employer,${this._escapeCSV(e.company)},${e.employeeCount}\n`;
    });

    return csv;
  }
  // Generates a comprehensive report in JSON format
  async generateFullReport(filters = {}) {
    const dashboard = await analyticsService.getFullDashboard(filters);
    return { generatedAt: new Date().toISOString(), filters, ...dashboard };
  }

  _escapeCSV(value) {
    if (value === null || value === undefined) return "";
    const str = String(value);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }
}

export default new ExportService();
