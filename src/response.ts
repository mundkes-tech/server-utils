export const ok = (data: any, message: "Success") => {
    return{
        success:true,
        message,
        data
    }
}

export const fail = (message = "Error", code = "Error") => {
    return{
        success : false,
        code,
        message
    }
}