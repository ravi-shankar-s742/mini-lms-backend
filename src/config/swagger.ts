export const swaggerSpec = {
    openapi: "3.0.0",
    info: {
        title: "LMS API",
        version: "1.0.0",
        description: "Mini LMS Backend",
    },
    servers: [{ url: "http://localhost:5000" }],

    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },
    },

    tags: [
        { name: "Auth" },
        { name: "Admin - Students" },
        { name: "Admin - Courses" },
        { name: "Admin - Lessons" },
        { name: "Admin - Enrollments" },
        { name: "Admin - Reports" },
        { name: "Student - Courses" },
        { name: "Student - Lessons" },
        { name: "Student - Progress" },
    ],

    paths: {
        // ================= AUTH ================= (2)
        "/api/auth/admin/login": {
            post: {
                tags: ["Auth"],
                summary: "Admin login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { email: "admin@test.com", password: "123456" },
                        },
                    },
                },
                responses: {
                    200: { description: "Login successful" },
                    401: { description: "Invalid email or password" },
                    422: { description: "Validation failed" },
                },
            },
        },

        "/api/auth/student/login": {
            post: {
                tags: ["Auth"],
                summary: "Student login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { email: "student@test.com", password: "123456" },
                        },
                    },
                },
                responses: {
                    200: { description: "Login successful" },
                    401: { description: "Invalid email or password" },
                    422: { description: "Validation failed" },
                },
            },
        },

        // ================= STUDENTS ================= (4)
        "/api/admin/students": {
            post: {
                tags: ["Admin - Students"],
                summary: "Create student",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                name: "Ravi",
                                email: "ravi@test.com",
                                password: "123456",
                            },
                        },
                    },
                },
                responses: {
                    201: { description: "Student created successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    409: { description: "Email already exists" },
                    422: { description: "Validation failed" },
                },
            },
            get: {
                tags: ["Admin - Students"],
                summary: "Get all students",
                security: [{ bearerAuth: [] }],
                parameters: [
                    { name: "page", in: "query", schema: { type: "integer", default: 1 } },
                    { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
                ],
                responses: {
                    200: { description: "Students fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                },
            },
        },

        "/api/admin/students/{id}": {
            get: {
                tags: ["Admin - Students"],
                summary: "Get student by ID",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Student fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Student not found" },
                },
            },
            put: {
                tags: ["Admin - Students"],
                summary: "Update student",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { name: "Updated Name" },
                        },
                    },
                },
                responses: {
                    200: { description: "Student updated successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Student not found" },
                    422: { description: "Validation failed" },
                },
            },
        },

        // ================= COURSES ================= (4)
        "/api/admin/courses": {
            post: {
                tags: ["Admin - Courses"],
                summary: "Create course",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { name: "Node", description: "Backend" },
                        },
                    },
                },
                responses: {
                    201: { description: "Course created successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    422: { description: "Validation failed" },
                },
            },
            get: {
                tags: ["Admin - Courses"],
                summary: "Get all courses (paginated)",
                security: [{ bearerAuth: [] }],
                parameters: [
                    { name: "page", in: "query", schema: { type: "integer", default: 1 }, description: "Page number" },
                    { name: "limit", in: "query", schema: { type: "integer", default: 10 }, description: "Records per page" },
                ],
                responses: {
                    200: { description: "Courses fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    500: { description: "Internal server error" },
                },
            },
        },

        "/api/admin/courses/{id}": {
            put: {
                tags: ["Admin - Courses"],
                summary: "Update course",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { name: "Updated Course", description: "Updated description" },
                        },
                    },
                },
                responses: {
                    200: { description: "Course updated successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Course not found" },
                    422: { description: "Validation failed" },
                },
            },
            delete: {
                tags: ["Admin - Courses"],
                summary: "Delete course",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Course deleted successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Course not found" },
                },
            },
        },

        // ================= LESSONS ================= (3)
        "/api/admin/courses/{courseId}/lessons": {
            post: {
                tags: ["Admin - Lessons"],
                summary: "Create lesson",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "courseId", in: "path", required: true, schema: { type: "string" } }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { title: "Intro", duration: 100 },
                        },
                    },
                },
                responses: {
                    201: { description: "Lesson created successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Course not found" },
                    422: { description: "Validation failed" },
                },
            },
        },

        "/api/admin/lessons/{id}": {
            put: {
                tags: ["Admin - Lessons"],
                summary: "Update lesson",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { title: "Updated Title", duration: 200 },
                        },
                    },
                },
                responses: {
                    200: { description: "Lesson updated successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Lesson not found" },
                    422: { description: "Validation failed" },
                },
            },
            delete: {
                tags: ["Admin - Lessons"],
                summary: "Delete lesson",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Lesson deleted successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Lesson not found" },
                },
            },
        },

        // ================= ENROLLMENTS ================= (4)
        "/api/admin/enrollments": {
            post: {
                tags: ["Admin - Enrollments"],
                summary: "Enroll student",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: { studentId: "uuid", courseId: "uuid" },
                        },
                    },
                },
                responses: {
                    201: { description: "Student enrolled successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Student or course not found" },
                    409: { description: "Student already enrolled" },
                    422: { description: "Validation failed" },
                },
            },
        },

        "/api/admin/enrollments/{id}": {
            delete: {
                tags: ["Admin - Enrollments"],
                summary: "Delete enrollment",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Enrollment removed successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Enrollment not found" },
                },
            },
        },

        "/api/admin/enrollments/student/{studentId}": {
            get: {
                tags: ["Admin - Enrollments"],
                summary: "Get enrollments by student",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "studentId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Enrollments fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Student not found" },
                },
            },
        },

        "/api/admin/enrollments/course/{courseId}": {
            get: {
                tags: ["Admin - Enrollments"],
                summary: "Get enrollments by course",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "courseId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Enrollments fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Course not found" },
                },
            },
        },

        // ================= REPORTS ================= (2)
        "/api/admin/reports/students/{studentId}/progress": {
            get: {
                tags: ["Admin - Reports"],
                summary: "Student progress report",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "studentId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Report fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Student not found" },
                },
            },
        },

        "/api/admin/reports/courses/{courseId}": {
            get: {
                tags: ["Admin - Reports"],
                summary: "Course completion report",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "courseId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Report fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Course not found" },
                },
            },
        },

        // ================= STUDENT - COURSES ================= (2)
        "/api/student/courses": {
            get: {
                tags: ["Student - Courses"],
                summary: "Get my courses",
                security: [{ bearerAuth: [] }],
                parameters: [
                    { name: "page", in: "query", schema: { type: "integer", default: 1 }, description: "Page number" },
                    { name: "limit", in: "query", schema: { type: "integer", default: 10 }, description: "Records per page" },
                ],
                responses: {
                    200: { description: "Courses fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                },
            },
        },

        "/api/student/courses/{courseId}": {
            get: {
                tags: ["Student - Courses"],
                summary: "Get course details",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "courseId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Course fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden - not enrolled" },
                    404: { description: "Course not found" },
                },
            },
        },

        // ================= STUDENT - LESSONS ================= (1)
        "/api/student/lessons/{lessonId}": {
            get: {
                tags: ["Student - Lessons"],
                summary: "Get lesson details",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "lessonId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Lesson fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden - not enrolled in course" },
                    404: { description: "Lesson not found" },
                },
            },
        },

        // ================= STUDENT - PROGRESS ================= (3)
        "/api/student/progress": {
            post: {
                tags: ["Student - Progress"],
                summary: "Update video progress",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                lessonId: "uuid",
                                lastPosition: 120,
                                watchPercentage: 45.5,
                                timeSpent: 130,
                            },
                        },
                    },
                },
                responses: {
                    200: { description: "Progress updated successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Lesson not found" },
                    422: { description: "Validation failed" },
                },
            },
        },

        "/api/student/progress/{lessonId}": {
            get: {
                tags: ["Student - Progress"],
                summary: "Get lesson progress",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "lessonId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Progress fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden" },
                    404: { description: "Progress not found" },
                },
            },
        },

        "/api/student/courses/{courseId}/progress": {
            get: {
                tags: ["Student - Progress"],
                summary: "Get course progress",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "courseId", in: "path", required: true, schema: { type: "string" } }],
                responses: {
                    200: { description: "Course progress fetched successfully" },
                    401: { description: "Unauthorized" },
                    403: { description: "Forbidden - not enrolled" },
                    404: { description: "Course not found" },
                },
            },
        },
    },
};