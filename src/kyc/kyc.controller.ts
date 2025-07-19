import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { KycService } from './kyc.service';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
import { CurrentUser } from 'utils/decorators/current-user.decorator';
import { UserEntity } from 'src/users/entities/user.entity';
import { AuthenticationGuard } from 'utils/guards/authentication.guards';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('kyc')
@ApiBearerAuth('access-token')
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}
  @UseGuards(AuthenticationGuard)
  @Post()
  create(
    @Body() createKycDto: CreateKycDto,
    @CurrentUser() currentUser: UserEntity,
  ) {
    return this.kycService.create(createKycDto, currentUser);
  }

  @Get()
  findAll() {
    return this.kycService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kycService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateKycDto: UpdateKycDto) {
    return this.kycService.update(+id, updateKycDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.kycService.remove(+id);
  }
}
