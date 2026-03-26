import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { GroupsService } from './groups.service';

@Controller({ path: 'groups', version: '1' })
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get()
  findAllGroups() {
    return this.groupsService.findAllGroups();
  }

  @Get('id/:id/users')
  findUsersByGroupId(
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.groupsService.findUsersByGroupId(
      id,
      Number(page),
      Number(limit),
    );
  }

  @Get('name/:name/users')
  findUsersByGroupName(
    @Param('name') name: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.groupsService.findUsersByGroupName(
      name,
      Number(page),
      Number(limit),
    );
  }
}
