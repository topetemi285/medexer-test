import { ApiProperty } from '@nestjs/swagger';

export class CreateExampleDto {
  @ApiProperty({ example: 'Asalu Peter' })
  name: string;

  @ApiProperty({ example: 25 })
  age: number;
}
