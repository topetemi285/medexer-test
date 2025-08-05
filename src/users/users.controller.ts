import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserSignUpDto } from './dto/user-signUpDto.dto';
import { AuthenticationGuard } from 'utils/guards/authentication.guards';
import { CurrentUser } from 'utils/decorators/current-user.decorator';
import { UserEntity } from './entities/user.entity';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserSignInDto } from './dto/user-signin.dto';
import { AuthorizationGuard } from 'utils/guards/authorization.guard';
import { Roles } from 'utils/common/user-roles.enum';
import { ForgotPasswordDto } from './dto/forget-password.dto';
import { PasswordDto } from './dto/password.dto';
import { DonationCenterService } from 'src/donation-center/donation-center.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly donorCenterService: DonationCenterService,
  ) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new user' })
  @ApiCreatedResponse({
    description: 'User successfully created',
    type: UserEntity,
  })
  signUp(@Body() userSignUpDtoDto: UserSignUpDto) {
    return this.usersService.signUp(userSignUpDtoDto);
  }

  @Post('signIn')
  @ApiOperation({ summary: 'LogIn A User' })
  @ApiCreatedResponse({
    description: 'User login successfully',
    type: UserEntity,
  })
  signIn(@Body() userSignInDto: UserSignInDto) {
    return this.usersService.signIn(userSignInDto);
  }

  @ApiOkResponse({ description: 'Forgot-password is successful' })
  @Post('forgot-password')
  forgotPasswordController(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.usersService.forgotPassword(forgotPasswordDto);
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify forgot password OTP token' })
  @ApiResponse({ status: 200, description: 'OTP verified successfully' })
  @ApiResponse({ status: 404, description: 'Invalid OTP token' })
  @Get('verify-otp')
  verifyOtpTokenController(@Query('token') token: string) {
    return this.usersService.verifyForgotPasswordToken(token);
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password with valid OTP token' })
  @ApiResponse({ status: 200, description: 'Password reset successful' })
  @ApiResponse({ status: 400, description: 'Invalid token or failure' })
  @Patch('reset-password')
  resetPasswordController(
    @Body('token') token: string,
    @Body('email') email: string,
    @Body() passwordDto: PasswordDto,
  ) {
    if (!passwordDto || !passwordDto.newPassword) {
      console.log(`[RESET-PASSWORD-ERROR] :: Missing Password`);
      throw new Error('Password is required');
    }

    const result = this.usersService.resetPassword({
      token,
      email,
      password: passwordDto.newPassword,
    });

    return result;
  }

  @UseGuards(AuthenticationGuard)
  @Get('me')
  getProfile(@CurrentUser() CurrentUser: UserEntity) {
    return CurrentUser;
  }

  @UseGuards(AuthenticationGuard, AuthorizationGuard([Roles.ADMIN]))
  @Get('users-location')
  @ApiOkResponse({ description: 'Returns all user locations' })
  getUserLocations() {
    return this.usersService.getAllUserLocations();
  }

  @ApiOkResponse({ description: 'Returns all users' })
  @Get('all')
  findAll() {
    return this.usersService.findAll();
  }

  @Get('all-donation-center')
  getAllDonationCenter() {
    return this.donorCenterService.findAllDonationCenterLocation();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEzIiwiZmlyc3ROYW1lIjoiQXNhbHUiLCJsYXN0TmFtZSI6IlBldGVyIiwiZW1haWwiOiJ0b3BldGVtaTI4NUBleGFtcGxlLmNvbSIsInBob25lIjoiKzIzNDgwMTIzNDU2NzgiLCJyZWZlcnJhbENvZGUiOiJBQkMxMjMiLCJsYXRpdHVkZSI6IlBldGVyIiwibG9uZ2l0dWRlIjoiMy4zNzkyIiwiaWF0IjoxNzUyNzQ3OTg1LCJleHAiOjE3NTM2MTE5ODV9._bvDOjtJGIGPL7tXCj6U4gQ1XR_0xGa7cH0BhE7Exrk
