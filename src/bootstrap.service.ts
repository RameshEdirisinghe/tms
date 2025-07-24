import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { UserService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { UserRole } from './common/enums/role.enum';

@Injectable()
export class BootstrapService implements OnApplicationBootstrap {
  constructor(
    private readonly userService: UserService,
    private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const email = this.configService.get<string>('DEFAULT_USER_EMAIL');
    const password = this.configService.get<string>('DEFAULT_USER_PASSWORD');
    const fullName = this.configService.get<string>('DEFAULT_USER_FULLNAME');
    const jobRole = this.configService.get<string>('DEFAULT_USER_JOBROLE');
    const university = this.configService.get<string>('DEFAULT_USER_UNIVERSITY');
    const position = this.configService.get<string>('DEFAULT_USER_POSITION');
    const profilePic = this.configService.get<string>('DEFAULT_USER_PROFILE_PIC');
    const contactNumber = this.configService.get<string>('DEFAULT_USER_CONTACT');
    const isTeamLeader =
      this.configService.get<string>('DEFAULT_USER_IS_LEADER') === 'true';
    const role = this.configService.get<string>('DEFAULT_USER_ROLE') as UserRole;
    const teamIdRaw = this.configService.get<string>('DEFAULT_USER_TEAMID');
    const teamId = teamIdRaw === 'null' || !teamIdRaw ? undefined : teamIdRaw;


    if (!email || !password) {
      console.warn(
        '⚠️ DEFAULT_USER_EMAIL or DEFAULT_USER_PASSWORD not set in .env. Skipping default user creation.',
      );
      return;
    }

    const existingUser = await this.userService.findByEmail(email);

    if (!existingUser) {
      const hashedPassword = await bcrypt.hash(password, 10);

      await this.userService.create({
        email,
        password: password,
        fullName,
        jobRole,
        university,
        position,
        profilePic,
        contactNumber,
        isTeamLeader,
        userRole: role || UserRole.SuperAdmin,
        teamId,
      });

      console.log(`✅ Default SuperAdmin user created: ${email}`);
    } else {
      console.log(`ℹ️ Default SuperAdmin user already exists: ${email}`);
    }
  }
}
