import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsUrlOrEmpty(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isUrlOrEmpty',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          // Accept undefined, null, or empty string
          if (value === undefined || value === null || value === '') {
            return true;
          }
          // If value exists and is not empty, validate as URL
          if (typeof value !== 'string') {
            return false;
          }
          try {
            new URL(value);
            return true;
          } catch {
            return false;
          }
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must be a valid URL or empty string`;
        }
      }
    });
  };
}