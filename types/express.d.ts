import { User as DBUser } from 'src/users/users.entity';
import { Project } from 'src/projects/projects.entity';

type ProductUser = DBUser;

declare global {
  namespace Express {
    interface User extends ProductUser {}
    interface Request {
      project: Project;
    }
  }
}
