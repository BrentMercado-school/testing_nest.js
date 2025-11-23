import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private users: any[] = [];


  getHello(): string {
    return 'Hello World!';
  }

  getAllUsers() {
    return this.users;
  }

  createUser(fname: string, lname: string) {
    console.log(fname)
    this.users.push({ fname, lname })
    return `Welcome ${fname} ${lname}`;
  }
}
