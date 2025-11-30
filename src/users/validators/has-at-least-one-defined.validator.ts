import {
  ValidatorConstraint,
  ValidationArguments,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'hasAtLeastOneDefined', async: false })
export class HasAtLeastOneDefined implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments) {
    const dto = args.object as Record<string, any>;

    const userFields = Object.entries(dto).filter(
      ([key, value]) => key !== '_atLeastOne',
    );

    return userFields.some(([, value]) => value !== undefined);
  }

  defaultMessage(args: ValidationArguments) {
    return 'At least one field must be provided for update';
  }
}
