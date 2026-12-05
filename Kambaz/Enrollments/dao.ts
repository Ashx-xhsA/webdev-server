import model from "./model";
export default function EnrollmentsDao() {
  function findAllEnrollments() {
    return model.find();
  }
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    // skip enrollments whose course no longer exists
    return enrollments
      .map((enrollment) => enrollment.course)
      .filter((course) => course);
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments
      .map((enrollment) => enrollment.user)
      .filter((user) => user);
  }
  async function enrollUserInCourse(userId, courseId) {
    // already enrolled: return the existing enrollment instead of a duplicate
    const existing = await model.findOne({ user: userId, course: courseId });
    if (existing) return existing;
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  return {
    findAllEnrollments,
    findCoursesForUser,
    findUsersForCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
