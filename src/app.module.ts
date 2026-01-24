import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoleModule } from './role/role.module';
import { ProjectModule } from './project/project.module';

@Module({
  imports: [RoleModule, ProjectModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
