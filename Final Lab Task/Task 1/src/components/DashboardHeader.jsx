
import PropTypes from "prop-types";
import StatBadge from "./StatBadge";

function DashboardHeader({ title, tagline, totalStudents }) {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div>
          <p className="header-label">STUDENT MANAGEMENT</p>
          <h1>{title}</h1>
          <p className="header-tagline">{tagline}</p>
        </div>

        <StatBadge
          label="Total Students"
          value={totalStudents}
        />
      </div>

      <nav className="navbar">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  totalStudents: PropTypes.number.isRequired,
};

export default DashboardHeader;
