import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthUser,
  CurrentUser,
} from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { DeliveryService } from './delivery.service';
import { OrderActionDto, UpdateLocationDto } from './dto/delivery.dto';

@ApiTags('delivery')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller({ path: 'delivery', version: '1' })
export class DeliveryController {
  constructor(private readonly delivery: DeliveryService) {}

  @Post('online')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'Go online' })
  online(@CurrentUser() user: AuthUser) {
    return this.delivery.goOnline(user.userId);
  }

  @Post('offline')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'Go offline' })
  offline(@CurrentUser() user: AuthUser) {
    return this.delivery.goOffline(user.userId);
  }

  @Get('orders')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'List assigned orders' })
  orders(@CurrentUser() user: AuthUser) {
    return this.delivery.listAssignedOrders(user.userId);
  }

  @Post('accept')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'Accept an assigned order' })
  accept(@CurrentUser() user: AuthUser, @Body() dto: OrderActionDto) {
    return this.delivery.accept(user.userId, dto.orderId);
  }

  @Post('location')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'Update current location' })
  location(@CurrentUser() user: AuthUser, @Body() dto: UpdateLocationDto) {
    return this.delivery.updateLocation(user.userId, dto.lat, dto.lng);
  }

  @Post('delivered')
  @Roles(Role.DELIVERY)
  @ApiOperation({ summary: 'Mark an order delivered' })
  delivered(@CurrentUser() user: AuthUser, @Body() dto: OrderActionDto) {
    return this.delivery.markDelivered(user.userId, dto.orderId);
  }
}
