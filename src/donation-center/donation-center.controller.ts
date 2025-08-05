import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { DonationCenterService } from './donation-center.service';
import { CreateDonationCenterDto } from './dto/create-donation-center.dto';
import { UpdateDonationCenterDto } from './dto/update-donation-center.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { DonationCenterEntity } from './entities/donation-center.entity';
import { UserEntity } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/users.service';
import { SignInDonationCenterDto } from './dto/signin-donation-center.dto';
import { AppointmentService } from 'src/appointment/appointment.service';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import { AuthenticationGuard } from 'utils/guards/authentication.guards';
import { CurrentUser } from 'utils/decorators/current-user.decorator';
// import { AuthorizationGuard } from 'utils/guards/authorization.guard';
// import { Roles } from 'utils/common/user-roles.enum';

@ApiTags('donation-center')
@Controller('donation-center')
export class DonationCenterController {
  constructor(
    private readonly donationCenterService: DonationCenterService,
    private readonly usersService: UsersService,
    private readonly appointmentService: AppointmentService,
  ) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new donation center' })
  @ApiCreatedResponse({
    description: 'center successfully created',
    type: DonationCenterEntity,
  })
  signup(@Body() createDonationCenterDto: CreateDonationCenterDto) {
    return this.donationCenterService.signup(createDonationCenterDto);
  }

  @Post('signin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Login a donation center' })
  @ApiCreatedResponse({
    description: 'Donation Center Login Successful',
  })
  signin(@Body() signInDonationCenterDto: SignInDonationCenterDto) {
    return this.donationCenterService.signIn(signInDonationCenterDto);
  }

  @Get('all-donor')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fetch All User' })
  @ApiCreatedResponse({
    description: 'All User Fetched',
    type: UserEntity,
  })
  findAllDonor() {
    // return this.usersService.findAll();
    return this.donationCenterService.findAllDonationCenterLocation();
  }

  @ApiBearerAuth('access-token')
  @UseGuards(
    AuthenticationGuard,
    // , AuthorizationGuard([Roles.ADMIN])
  )
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Fetch Center Appointment' })
  @ApiCreatedResponse({
    description: 'Appointment Fetched',
    type: AppointmentEntity,
  })
  @Get('my-appointment')
  getMyAppointment(@CurrentUser() currentUser: DonationCenterEntity) {
    return this.appointmentService.getAppointmentByDonationCenter(currentUser);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDonationCenterDto: UpdateDonationCenterDto,
  ) {
    return this.donationCenterService.update(+id, updateDonationCenterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.donationCenterService.remove(+id);
  }
}
