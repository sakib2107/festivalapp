import { auth } from "./firebase-config.js";

import {
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

console.log("Current User:", user);

if (user) {

```
console.log("Logged In");

window.location.href =
  "dashboard.html";
```

} else {

```
console.log("Not Logged In");
```

}

});
