//add emp details

import { CommonApi } from "./CommonApi"
import { serverURL } from "./ServerURL"

export const addEmployeeAPI = async (reqBody) => {
    return await CommonApi("POST", `${serverURL}/employees`, reqBody)
}

export const getEmployeeAPI = async () => {
    return await CommonApi("GET", `${serverURL}/employees`,"")
}
export const deleteEmployeeAPI = async (id) => {
    return await CommonApi("DELETE", `${serverURL}/employees/${id}`,"")
}
export const getEditEmployeeAPI = async (id) => {
    return await CommonApi("GET", `${serverURL}/employees/${id}`,"")
}
export const updateEditEmployeeAPI = async (id,reqBody) => {
    return await CommonApi("PUT", `${serverURL}/employees/${id}`,reqBody)
}