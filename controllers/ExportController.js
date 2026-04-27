import exportService from "../services/ExportService.js";

// Controller for export-related routes
class ExportController {
  async exportAlumniCSV(req, res) {
    try {
      const filters = req.query;
      const csv = await exportService.generateAlumniCSV(filters);

      res.setHeader("Content-Type", "text/csv");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=alumni_directory.csv"
      );
      return res.send(csv);
    } catch (error) {
      req.flash("error", "Export failed");
      res.redirect("/analytics/export");
    }
  }

  async exportSkillsGapCSV(req, res) {
    try {
      const filters = req.query;
      const csv = await exportService.generateSkillsGapCSV(filters);

      res.setHeader("Content-Type", "text/csv");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=skills_gap_report.csv"
      );
      return res.send(csv);
    } catch (error) {
      req.flash("error", "Export failed");
      res.redirect("/analytics/export");
    }
  }

  async exportEmploymentCSV(req, res) {
    try {
      const filters = req.query;
      const csv = await exportService.generateEmploymentCSV(filters);

      res.setHeader("Content-Type", "text/csv");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=employment_report.csv"
      );
      return res.send(csv);
    } catch (error) {
      req.flash("error", "Export failed");
      res.redirect("/analytics/export");
    }
  }

  async exportFullReport(req, res) {
    try {
      const filters = req.query;
      const report = await exportService.generateFullReport(filters);

      res.setHeader("Content-Type", "application/json");
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=full_analytics_report.json"
      );
      return res.json(report);
    } catch (error) {
      req.flash("error", "Export failed");
      res.redirect("/analytics/export");
    }
  }
}

export default new ExportController();
