


class ApiError{
    constructor(success, data, message="Success") {
        this.success = success;
        this.data = data;
        this.message = message;
    }
}