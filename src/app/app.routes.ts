import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { UserProfile } from './pages/user-profile/user-profile';
import { Notifications } from './pages/notifications/notifications';
import { FriendsList } from './pages/friends-list/friends-list';
import { Notfound } from './pages/notfound/notfound';
import { Detailconfernce } from './pages/detailconfernce/detailconfernce';

export const routes: Routes = [
  {path:"home",component: Home},
  {path:"list_conf",component: ListConf},
  {path:"user-profile",component: UserProfile},
  {path:"notifications",component: Notifications},
  {path:"friends-list",component: FriendsList},
  {path:"",redirectTo:"home",pathMatch: "full"},
  {path:"confernece/:id",component: Detailconfernce},

  {path:"**",component: Notfound},





];
