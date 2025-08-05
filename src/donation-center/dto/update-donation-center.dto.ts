import { PartialType } from '@nestjs/swagger';
import { CreateDonationCenterDto } from './create-donation-center.dto';

export class UpdateDonationCenterDto extends PartialType(CreateDonationCenterDto) {}
