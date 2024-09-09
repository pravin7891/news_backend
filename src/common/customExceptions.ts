export class BadRequestException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'BadRequest';
    }
}
export class NotFoundException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'BadRequest';
    }
}
export class UnauhtorizedException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'UnauthorizedRequest';
    }
}

export class ServerException extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ServerError';
    }
}

