import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './infrastructure/config/database.config';
import { CoreModule } from './infrastructure/modules/CoreModule';
import { ProductModule } from './infrastructure/modules/ProductModule';
import { UserModule } from './infrastructure/modules/UserModule';
import { OrderModule } from './infrastructure/modules/OrderModule';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(databaseConfig()),
    CoreModule,
    ProductModule,
    UserModule,
    OrderModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
