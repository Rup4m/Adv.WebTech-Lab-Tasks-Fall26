
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  return (
    <div className="student-card">
      <div className="student-top">
        <div className="student-avatar">{avatar}</div>

        <div>
          <h3>{name}</h3>
          <p className="student-id">ID: {id}</p>
        </div>
      </div>

      <div className="student-info">
        <p><span>Major</span> {major}</p>
        <p><span>GPA</span> <strong>{gpa}</strong></p>
      </div>

      <div className="courses-section">
        <h4>Enrolled Courses</h4>

        <div className="course-list">
          {courses.map((course, index) => (
            <CourseTag
              key={index}
              courseName={course.name}
              color={course.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default StudentCard;
