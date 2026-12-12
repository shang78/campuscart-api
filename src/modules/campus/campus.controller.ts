import { Controller, Get } from '@nestjs/common';
import { CampusService } from './campus.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Campus')
@Controller('campus')
export class CampusController {
  constructor(private readonly campusService: CampusService) {}

  @Get()
  getInfo() {
    return this.campusService.getCampusInfo();
  }
}