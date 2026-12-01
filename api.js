const API_URL = 'http://localhost:8000';

const apiRequest = async (endpoint, method = 'GET', data = null) => {
    const url = `${API_URL}${endpoint}`;
    const options = { method };

    if (data) {
        options.body = data instanceof FormData ? data : JSON.stringify(data);
        if (!(data instanceof FormData)) {
            options.headers = { 'Content-Type': 'application/json' };
        }
    }

    try {
        const response = await fetch(url, options);
        return response;
    } catch (error) {
        throw new Error(`An error occurred while processing your request : ${error}`);
    }
};

// -------------------------------Start Of Student API's---------------------------------------------------------

export const studentRegister = (signupData) => {
    return apiRequest('/student/create', 'POST',
        signupData);
};

export const studentLogin = (loginData) => {
    return apiRequest('/student/login', 'POST', loginData);
};

export const getStudents = () => {
    return apiRequest('/student/', 'GET');
}

export const getStudentById = (id) => {
    return apiRequest(`/student/${id}`, 'GET');
}

export const updateStudentById = (id, userData) => {
    return apiRequest(`/student/updateById/${id}`, 'PUT', userData);
}

export const changeStudentPassword = (id, changeUserPasswordData) => {
    return apiRequest(`/student/changePassword/${id}`, 'PUT', changeUserPasswordData);
}

export const universityChangePassword = (id, changeUserPasswordData) => {
    return apiRequest(`/university/changePassword/${id}`, 'PUT', changeUserPasswordData);
}

export const studentForgotPassword = (email) => {
    return apiRequest(`/student/forgotPassword/${email}`, 'PUT');
}

export const approveStudent = (id) => {
    return apiRequest(`/student/approve/${id}`, 'PUT');
}

export const rejectStudent = (id) => {
    return apiRequest(`/student/reject/${id}`, 'PUT');
}

// -------------------------------End Of Student API's---------------------------------------------------------



// -------------------------------Start Of College API's---------------------------------------------------------

export const collegeRegister = (signupData) => {
    return apiRequest('/college/create', 'POST',
        signupData);
};

export const collegeLogin = (loginData) => {
    return apiRequest('/college/login', 'POST', loginData);
};

export const getColleges = () => {
    return apiRequest('/college/', 'GET');
}

export const getStudentsByCollegeId = (college) => {
    return apiRequest(`/student/findByCollege/${college}`, 'GET');

}

export const findStudentByRollNo = (rollNo) => {
    return apiRequest(`/student/findByRollNo/${rollNo}`, 'GET');
}

export const getCollegeById = (id) => {
    return apiRequest(`/college/${id}`, 'GET');
}

export const updateCollegeById = (id, userData) => {
    return apiRequest(`/college/updateById/${id}`, 'PUT', userData);
}

export const changeCollegePassword = (id, changeUserPasswordData) => {
    return apiRequest(`/college/changePassword/${id}`, 'PUT', changeUserPasswordData);
}

export const collegeForgotPassword = (email) => {
    return apiRequest(`/college/forgotPassword/${email}`, 'PUT');
}

export const approveCollege = (id) => {
    return apiRequest(`/college/approve/${id}`, 'PUT');
}

export const rejectCollege = (id) => {
    return apiRequest(`/college/reject/${id}`, 'PUT');
}

// -------------------------------End Of College API's---------------------------------------------------------

// -------------------------------Start Of Evaluator API's---------------------------------------------------------

export const evaluatorRegister = (signupData) => {
    return apiRequest('/evaluator/create', 'POST',
        signupData);
};

export const evaluatorLogin = (loginData) => {
    return apiRequest('/evaluator/login', 'POST', loginData);
};

export const getEvaluators = () => {
    return apiRequest('/evaluator/', 'GET');
}

export const getEvaluatorById = (id) => {
    return apiRequest(`/evaluator/${id}`, 'GET');
}

export const updateEvaluatorById = (id, userData) => {
    return apiRequest(`/evaluator/updateById/${id}`, 'PUT', userData);
}

export const changeEvaluatorPassword = (id, changeUserPasswordData) => {
    return apiRequest(`/evaluator/changePassword/${id}`, 'PUT', changeUserPasswordData);
}

export const evaluatorForgotPassword = (email) => {
    return apiRequest(`/evaluator/forgotPassword/${email}`, 'PUT');
}

export const approveEvaluator = (id) => {
    return apiRequest(`/evaluator/approve/${id}`, 'PUT');
}

export const rejectEvaluator = (id) => {
    return apiRequest(`/evaluator/reject/${id}`, 'PUT');
}

// -------------------------------End Of College API's---------------------------------------------------------


// -------------------------------Start Of University API's---------------------------------------------------------


export const universityLogin = (loginData) => {
    return apiRequest('/university/login', 'POST', loginData);
};

export const universityForgotPassword = (email) => {
    return apiRequest(`/university/forgotPassword/${email}`, 'PUT');
}



// -------------------------------End Of University API's---------------------------------------------------------



// -------------------------------Start Of Course API's---------------------------------------------------------

export const createCourse = (categoryData) => {
    return apiRequest('/course/create', 'POST', categoryData);
}

export const getAllCourses = () => {
    return apiRequest('/course/', 'GET');
}

export const getCourseByID = (id) => {
    return apiRequest(`/course/${id}`, 'GET');
}

export const updateCourseById = (id, updateCategoryData) => {
    return apiRequest(`/course/updateById/${id}`, 'PUT', updateCategoryData);
}

export const deleteCourseById = (id) => {
    return apiRequest(`/course/deleteById/${id}`, 'DELETE')
}

// -------------------------------End Of Course API's---------------------------------------------------------



// -------------------------------Start Of Subject API's---------------------------------------------------------

export const createSubject = (categoryData) => {
    return apiRequest('/subject/create', 'POST', categoryData);
}

export const getAllSubjects = () => {
    return apiRequest('/subject/', 'GET');
}

export const updateSubjectById = (id, updateCategoryData) => {
    return apiRequest(`/subject/updateById/${id}`, 'PUT', updateCategoryData);
}

export const deleteSubjectById = (id) => {
    return apiRequest(`/subject/deleteById/${id}`, 'DELETE')
}

// -------------------------------End Of Subject API's---------------------------------------------------------



// -------------------------------Start Of Answer sheet API's---------------------------------------------------------

export const saveAnswerSheet = (data) => {
    return apiRequest('/answerSheet/create', 'POST', data);
}

export const getAllAnswerSheets = () => {
    return apiRequest('/answerSheet/', 'GET');
}

export const getAnswerSheetsByStudent = (student) => {
    return apiRequest(`/answerSheet/getByStudent/${student}`, 'GET');
}

export const getAnswerSheetsBySubject = (subject) => {
    return apiRequest(`/answerSheet/getBySubject/${subject}`, 'GET');
}

export const getAllAnswerSheetsByCollege = (college) => {
    return apiRequest(`/answerSheet/getByCollege/${college}`, 'GET');
}

export const getAnswerSheetByStudentAndSubject = (student, subject) => {
    return apiRequest(`/answerSheet/getByStudentAndSubject/${student}/${subject}`, 'GET');
}

export const updateAnswerSheetById = (id, data) => {
    return apiRequest(`/answerSheet/updateById/${id}`, 'PUT', data);
}

export const deleteAnswerSheetById = (id) => {
    return apiRequest(`/answerSheet/deleteById/${id}`, 'DELETE');
}

// -------------------------------End Of Answer sheet API's---------------------------------------------------------


// -------------------------------Start Of Marks sheet API's---------------------------------------------------------

export const createMark = (data) => {
    return apiRequest('/mark/create', 'POST', data);
}

export const getMarksByAnswerSheetId = (answerSheet) => {
    return apiRequest(`/mark/getByAnswerSheetId/${answerSheet}`, 'GET');
}

export const getMarks = () => {
    return apiRequest('/mark/', 'GET');
}

export const getMarksByCollege = (college) => {
    return apiRequest(`/mark/getByCollege/${college}`, 'GET');
}

export const getMarksByStudent = (student) => {
    return apiRequest(`/mark/getMarksListByStudent/${student}`, 'GET');
}

// -------------------------------End Of Marks sheet API's---------------------------------------------------------

// ----------------------------------------------------------------------------------------

export const createCategory = (categoryData) => {
    return apiRequest('/category/createCategory', 'POST', categoryData);
}

export const getAllCategories = () => {
    return apiRequest('/category', 'GET');
}

export const updateCategoryById = (id, updateCategoryData) => {
    return apiRequest(`/category/updateCategoryById/${id}`, 'PUT', updateCategoryData);
}

export const deleteCategoryById = (id) => {
    return apiRequest(`/category/deleteCategoryById/${id}`, 'DELETE')
}

export const createSubcategory = (subcategoryData) => {
    return apiRequest('/subcategory/createSubcategory', 'POST', subcategoryData);
}

export const deleteSubcategoryById = () => {
    return apiRequest('/subcategory', 'GET');
}

export const getAllSubcategories = (id, updateSubcategoryData) => {
    return apiRequest(`/subcategory/updateSubcategoryById/${id}`, 'PUT', updateSubcategoryData);
}

export const updateSubcategoryById = (id) => {
    return apiRequest(`/subcategory/deleteSubcategoryById/${id}`, 'DELETE')
}


export const createNotification = (notificationData) => {
    return apiRequest('/notification/createNotification', 'POST', notificationData);
}

export const getAllNotifications = () => {
    return apiRequest('/notification', 'GET');
}

export const updateNotificationById = (id, updateNotificationData) => {
    return apiRequest(`/notification/updateNotificationById/${id}`, 'PUT', updateNotificationData);
}

export const deleteNotificationById = (id) => {
    return apiRequest(`/notification/deleteNotificationById/${id}`, 'DELETE')
}
