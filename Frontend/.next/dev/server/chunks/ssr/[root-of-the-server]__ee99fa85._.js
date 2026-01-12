module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/api/client.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_HOST",
    ()=>API_HOST,
    "ApiError",
    ()=>ApiError,
    "apiClient",
    ()=>apiClient
]);
const API_BASE_URL = ("TURBOPACK compile-time value", "http://192.168.1.118:3000/api") || "http://192.168.1.118:3000/api";
const API_HOST = API_BASE_URL.replace(/\/api$/, "");
class ApiError extends Error {
    status;
    data;
    constructor(message, status, data){
        super(message), this.status = status, this.data = data;
        this.name = "ApiError";
    }
}
const getToken = ()=>{
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
};
const buildUrl = (endpoint, params)=>{
    let url = `${API_BASE_URL}${endpoint}`;
    if (params) {
        const searchParams = new URLSearchParams(params);
        url += `?${searchParams.toString()}`;
    }
    return url;
};
async function apiClient(endpoint, options = {}) {
    const { params, mapData, skipAuth, ...fetchOptions } = options;
    const url = buildUrl(endpoint, params);
    const token = getToken();
    const isFormData = typeof FormData !== "undefined" && fetchOptions.body instanceof FormData;
    const baseHeaders = isFormData ? {} : {
        "Content-Type": "application/json"
    };
    const headers = {
        ...baseHeaders,
        ...fetchOptions.headers,
        ...token && !skipAuth ? {
            Authorization: `Bearer ${token}`
        } : {}
    };
    const response = await fetch(url, {
        ...fetchOptions,
        headers,
        credentials: fetchOptions.credentials ?? "include",
        cache: fetchOptions.cache ?? "no-store"
    });
    const payload = await response.json().catch(()=>({}));
    if (!response.ok) {
        throw new ApiError(payload.message || payload.error || "An error occurred", response.status, payload);
    }
    const mapped = mapData ? mapData(payload) : payload;
    if (mapped && typeof mapped === "object" && !("success" in mapped)) {
        return {
            success: true,
            data: mapped,
            message: payload?.message
        };
    }
    return mapped;
}
}),
"[project]/lib/api/auth.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authApi",
    ()=>authApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapUser = (user)=>user ? {
        id: user.id,
        email: user.email,
        name: user.name,
        profession: user.profession,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt
    } : undefined;
const authApi = {
    register: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/register", {
            method: "POST",
            body: JSON.stringify({
                ...data,
                profession: data.profession?.toUpperCase()
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapUser(payload.user),
                    message: payload.message
                })
        }),
    login: async (data)=>{
        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/login", {
            method: "POST",
            body: JSON.stringify(data),
            mapData: (payload)=>({
                    success: true,
                    data: mapUser(payload.user),
                    token: payload.token,
                    message: payload.message
                })
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return response;
    },
    logout: async ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return {
            success: true
        };
    },
    forgotPassword: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/forgot-password", {
            method: "POST",
            body: JSON.stringify(data)
        }),
    resetPassword: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/reset-password", {
            method: "PUT",
            body: JSON.stringify({
                token: data.token,
                newPassword: data.password
            })
        }),
    me: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/auth/me", {
            mapData: (payload)=>({
                    success: true,
                    data: mapUser(payload.user)
                })
        })
};
}),
"[project]/lib/api/tests.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "testsApi",
    ()=>testsApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapTest = (test)=>{
    const dateValue = test?.date || test?.startDate || test?.endDate;
    return {
        id: test?.id,
        title: test?.title,
        description: test?.description,
        fee: test?.fee,
        startDate: dateValue || "",
        endDate: dateValue || "",
        isActive: dateValue ? new Date(dateValue) > new Date() : true,
        createdAt: test?.createdAt,
        link: test?.link
    };
};
const testsApi = {
    getAll: (page = 1, limit = 10)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/tests?page=${page}&limit=${limit}`, {
            mapData: (payload)=>({
                    success: true,
                    data: (payload.data || []).map(mapTest),
                    meta: payload.meta
                })
        }),
    getById: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/tests/${id}`, {
            mapData: (payload)=>({
                    success: true,
                    data: mapTest(payload.test || payload)
                })
        }),
    create: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/admin/tests", {
            method: "POST",
            body: JSON.stringify({
                title: data.title,
                description: data.description,
                fee: data.fee,
                date: data.startDate || data.endDate,
                link: data.link
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapTest(payload.test || payload),
                    message: payload.message
                })
        }),
    update: (id, data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/test/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                title: data.title,
                description: data.description,
                fee: data.fee,
                date: data.startDate || data.endDate,
                link: data.link
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapTest(payload.test || payload),
                    message: payload.message
                })
        }),
    delete: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/test/${id}`, {
            method: "DELETE",
            mapData: (payload)=>({
                    success: true,
                    data: payload,
                    message: payload.message || "Deleted"
                })
        })
};
}),
"[project]/lib/api/applications.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applicationsApi",
    ()=>applicationsApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapApplication = (application)=>({
        id: application?.id,
        userId: application?.userId,
        testId: application?.testId,
        status: application?.paymentStatus || application?.status || "PENDING",
        appliedAt: application?.appliedAt,
        test: application?.test ? {
            id: application.test.id,
            title: application.test.title,
            description: application.test.description,
            fee: application.test.fee,
            startDate: application.test.date || "",
            link: application.test.link || "",
            isActive: application.test.date ? new Date(application.test.date) > new Date() : true,
            createdAt: application.test.createdAt
        } : undefined,
        user: application?.user
    });
const applicationsApi = {
    getMyApplications: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/tests/my-tests", {
            mapData: (payload)=>({
                    success: true,
                    data: (payload.applications || payload.tests || []).map(mapApplication)
                })
        }),
    apply: (testId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/tests/apply", {
            method: "POST",
            body: JSON.stringify({
                testId
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapApplication(payload.application || payload),
                    message: payload.message
                })
        }),
    getAll: (page = 1, limit = 10)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/applications?page=${page}&limit=${limit}`, {
            mapData: (payload)=>({
                    success: true,
                    data: (payload.applications || []).map(mapApplication),
                    meta: payload.meta
                })
        })
};
}),
"[project]/lib/api/payments.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "paymentsApi",
    ()=>paymentsApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapTest = (test)=>test ? {
        id: test.id,
        title: test.title,
        description: test.description,
        fee: test.fee,
        startDate: test.date || "",
        endDate: test.date || "",
        isActive: test.date ? new Date(test.date) > new Date() : true,
        createdAt: test.createdAt,
        link: test.link
    } : undefined;
const mapUser = (user)=>user ? {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt
    } : undefined;
const toAbsoluteUrl = (path)=>{
    if (!path) {
        console.warn('toAbsoluteUrl called with empty path');
        return undefined;
    }
    if (path.startsWith("http")) {
        console.log('URL already absolute:', path);
        return path;
    }
    // Ensure path starts with /
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_HOST"]}${normalizedPath}`;
    console.log('Converted relative URL:', path, '→', url);
    return url;
};
const mapPayment = (payment)=>{
    const proofUrl = toAbsoluteUrl(payment?.screenshotUrl || payment?.proofUrl);
    // console.log('Mapping payment:', {
    //   screenshotUrl: payment?.screenshotUrl,
    //   proofUrl: payment?.proofUrl,
    //   finalUrl: proofUrl
    // });
    return {
        id: payment?.id,
        userId: payment?.userId,
        testId: payment?.testId,
        applicationId: payment?.applicationId,
        amount: payment?.amount ?? payment?.test?.fee ?? 0,
        proofUrl,
        status: payment?.status,
        createdAt: payment?.createdAt,
        updatedAt: payment?.updatedAt,
        test: mapTest(payment?.test),
        user: mapUser(payment?.user)
    };
};
const paymentsApi = {
    upload: (testId, file)=>{
        const formData = new FormData();
        formData.append("screenshot", file);
        formData.append("testId", testId);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/payments/upload-proof", {
            method: "POST",
            body: formData,
            headers: {},
            mapData: (payload)=>({
                    success: true,
                    data: mapPayment(payload.proof || payload),
                    message: payload.message
                })
        });
    },
    getMyPayments: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/payments/my-payments", {
            mapData: (payload)=>{
                console.log('My payments response:', payload);
                return {
                    success: true,
                    data: (payload.payments || []).map((p)=>{
                        const mapped = mapPayment(p);
                        // console.log('Mapped my payment:', p, '→', mapped);
                        return mapped;
                    })
                };
            }
        }),
    getAll: (page = 1, limit = 10)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/payments?page=${page}&limit=${limit}`, {
            mapData: (payload)=>{
                // console.log('Payments response:', payload);
                return {
                    success: true,
                    data: (payload.data || []).map((p)=>{
                        const mapped = mapPayment(p);
                        // console.log('Mapped payment:', p, '→', mapped);
                        return mapped;
                    }),
                    meta: payload.meta
                };
            }
        }),
    updateStatus: (id, status)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/payments/${id}/${status === "APPROVED" ? "approve" : "reject"}`, {
            method: "PUT",
            mapData: (payload)=>({
                    success: true,
                    data: mapPayment(payload.proof || payload),
                    message: payload.message
                })
        }),
    deletePayment: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/payments/${id}`, {
            method: "DELETE",
            mapData: (payload)=>({
                    success: true,
                    data: undefined,
                    message: payload.message || "Payment deleted successfully"
                })
        })
};
}),
"[project]/lib/api/marks.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "marksApi",
    ()=>marksApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapTest = (test)=>test ? {
        id: test.id,
        title: test.title,
        description: test.description,
        fee: test.fee,
        startDate: test.date || "",
        link: test.link || "",
        isActive: test.date ? new Date(test.date) > new Date() : true,
        createdAt: test.createdAt
    } : undefined;
const mapUser = (user)=>user ? {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt
    } : undefined;
const mapMark = (mark)=>({
        id: mark?.id,
        userId: mark?.userId,
        testId: mark?.testId,
        fileUrl: mark?.fileUrl?.startsWith("http") ? mark.fileUrl : (()=>{
            const path = mark?.fileUrl || "";
            const normalizedPath = path.startsWith('/') ? path : `/${path}`;
            return `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API_HOST"]}${normalizedPath}`;
        })(),
        score: mark?.score,
        isVerified: Boolean(mark?.verifiedByAdmin),
        feedback: mark?.feedback,
        uploadedAt: mark?.uploadedAt,
        test: mapTest(mark?.test),
        user: mapUser(mark?.user)
    });
const marksApi = {
    upload: (testId, file, score)=>{
        const formData = new FormData();
        formData.append("file", file);
        formData.append("score", score.toString());
        formData.append("testId", testId);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/marks/upload", {
            method: "POST",
            body: formData,
            headers: {},
            mapData: (payload)=>({
                    success: true,
                    data: mapMark(payload.mark || payload),
                    message: payload.message
                })
        });
    },
    getById: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks/${id}`, {
            mapData: (payload)=>({
                    success: true,
                    data: mapMark(payload.mark || payload)
                })
        }),
    verify: (id, data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                score: data.score
            }),
            mapData: (payload)=>{
                console.log('Verify response:', payload);
                return {
                    success: true,
                    data: mapMark(payload.mark || payload),
                    message: payload.message
                };
            }
        }),
    approve: (id, data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks/${id}/verify`, {
            method: "PUT",
            body: JSON.stringify({
                score: data?.score,
                feedback: data?.feedback
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapMark(payload.mark || payload),
                    message: payload.message || "Marks verified successfully"
                })
        }),
    reject: (id, feedback)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks/${id}/reject`, {
            method: "PUT",
            body: JSON.stringify({
                feedback
            }),
            mapData: (payload)=>({
                    success: true,
                    data: mapMark(payload.mark || payload),
                    message: payload.message || "Marks rejected"
                })
        }),
    getAll: (page = 1, limit = 10)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks?page=${page}&limit=${limit}`, {
            mapData: (payload)=>({
                    success: true,
                    data: (payload.data || []).map(mapMark),
                    meta: payload.meta
                })
        }),
    deleteMark: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/marks/${id}`, {
            method: "DELETE",
            mapData: (payload)=>({
                    success: true,
                    data: undefined,
                    message: payload.message || "Mark deleted successfully"
                })
        })
};
}),
"[project]/lib/api/users.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usersApi",
    ()=>usersApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapUser = (user)=>user ? {
        id: user.id,
        email: user.email,
        name: user.name,
        profession: user.profession,
        role: user.role?.toLowerCase?.() || user.role,
        createdAt: user.createdAt
    } : undefined;
const usersApi = {
    getProfile: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/users/profile", {
            mapData: (payload)=>({
                    success: true,
                    data: mapUser(payload.user || payload)
                })
        }),
    updateProfile: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])("/users/profile", {
            method: "PUT",
            body: JSON.stringify(data),
            mapData: (payload)=>({
                    success: true,
                    data: mapUser(payload.user || payload),
                    message: payload.message
                })
        }),
    getAll: (page = 1, limit = 10)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/users?page=${page}&limit=${limit}`, {
            mapData: (payload)=>({
                    success: true,
                    data: (payload.data || []).map(mapUser),
                    meta: payload.meta
                })
        })
};
}),
"[project]/lib/api/admin.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adminApi",
    ()=>adminApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
;
const mapTopStudent = (student)=>({
        id: student?.id,
        userId: student?.userId,
        testId: student?.testId,
        rank: student?.rank,
        score: student?.score,
        createdAt: student?.createdAt,
        user: student?.user,
        test: student?.test
    });
const adminApi = {
    register: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/register', {
            method: 'POST',
            body: JSON.stringify(data),
            mapData: (payload)=>({
                    success: true,
                    data: payload.user,
                    message: payload.message
                })
        }),
    updateSelf: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/self', {
            method: 'PUT',
            body: JSON.stringify(data)
        }),
    getStats: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/reports', {
            params: {
                _ts: Date.now().toString()
            },
            cache: 'no-store',
            mapData: (payload)=>({
                    success: true,
                    data: (()=>{
                        const s = payload.stats || payload;
                        return {
                            totalUsers: s.users ?? s.totalUsers ?? 0,
                            totalTests: s.tests ?? s.totalTests ?? 0,
                            totalApplications: s.applications ?? s.totalApplications ?? 0,
                            totalPayments: s.payments ?? s.totalPayments ?? 0,
                            pendingPayments: s.pendingPayments ?? 0,
                            approvedPayments: s.approvedPayments ?? 0
                        };
                    })()
                })
        }),
    /**
   * Upload a PDF/image or fetch existing top10.
   * - If `file` is provided, POST to `/admin/extractTopstudents` with FormData.
   * - If no `file`, fallback to GET `/admin/top10`.
   */ extractTopstudents: (testId, file)=>{
        if (file) {
            const form = new FormData();
            form.append('file', file);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/extractTopstudents', {
                method: 'POST',
                body: form,
                params: testId ? {
                    testId
                } : undefined,
                mapData: (payload)=>{
                    const raw = payload?.top ?? payload?.scores ?? payload?.data ?? payload ?? [];
                    const arr = Array.isArray(raw) ? raw : [];
                    const normalized = arr.map((item)=>{
                        if (typeof item === 'number') {
                            return {
                                id: '',
                                userId: '',
                                testId: testId ?? '',
                                rank: 0,
                                score: item,
                                createdAt: new Date().toISOString(),
                                user: undefined,
                                test: undefined
                            };
                        }
                        return mapTopStudent(item);
                    });
                    return {
                        success: true,
                        data: normalized,
                        message: payload?.message
                    };
                }
            });
        }
        // fallback -> existing top10 endpoint
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/top10', {
            params: testId ? {
                testId
            } : undefined,
            mapData: (payload)=>({
                    success: true,
                    data: (payload.top || []).map(mapTopStudent)
                })
        });
    },
    // Keep the older getter but delegate to the extractor (so callers remain compatible)
    getTopStudents: (testId)=>adminApi.extractTopstudents(testId),
    addTopStudent: (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])('/admin/students', {
            method: 'POST',
            body: JSON.stringify(data),
            mapData: (payload)=>({
                    success: true,
                    data: mapTopStudent(payload.topStudent || payload),
                    message: payload.message
                })
        }),
    removeTopStudent: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiClient"])(`/admin/students/${id}`, {
            method: 'DELETE',
            mapData: (payload)=>({
                    success: true,
                    data: payload,
                    message: payload.message
                })
        })
};
}),
"[project]/lib/api/index.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/client.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/auth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$tests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/tests.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$applications$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/applications.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$payments$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/payments.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$marks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/marks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$users$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/users.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$admin$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/admin.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
}),
"[project]/lib/context/auth-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/api/index.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/auth.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const refreshUser = async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].me();
            if (response.success && response.data) {
                setUser(response.data);
            } else {
                setUser(null);
            }
        } catch (error) {
            setUser(null);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshUser().finally(()=>setLoading(false));
    }, []);
    const login = async (email, password)=>{
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].login({
            email,
            password
        });
        if (response.success && response.data) {
            setUser(response.data);
            router.push(response.data.role === "admin" ? "/admin" : "/profile");
        }
    };
    const logout = async ()=>{
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].logout();
        setUser(null);
        router.push("/");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            loading,
            login,
            logout,
            refreshUser
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/context/auth-context.tsx",
        lineNumber: 55,
        columnNumber: 10
    }, this);
}
function useAuth() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
}),
"[project]/app/register-sw.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RegisterServiceWorker",
    ()=>RegisterServiceWorker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function RegisterServiceWorker() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("serviceWorker" in navigator) {
            window.addEventListener("load", ()=>{
                navigator.serviceWorker.register("/sw.js").then((registration)=>{
                    console.log("SW registered: ", registration);
                }).catch((registrationError)=>{
                    console.log("SW registration failed: ", registrationError);
                });
            });
        }
    }, []);
    return null;
}
}),
"[project]/app/providers.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Providers",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2f$auth$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/context/auth-context.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$register$2d$sw$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/register-sw.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2f$auth$2d$context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AuthProvider"], {
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Toaster"], {
                position: "top-right",
                toastOptions: {
                    duration: 4000,
                    style: {
                        background: "var(--background)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)"
                    }
                }
            }, void 0, false, {
                fileName: "[project]/app/providers.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$register$2d$sw$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RegisterServiceWorker"], {}, void 0, false, {
                fileName: "[project]/app/providers.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/providers.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ee99fa85._.js.map