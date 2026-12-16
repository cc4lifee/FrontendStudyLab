import type { CodingChallenge } from '../core/models/study.models';

const APP_CONFIG = `import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()],
};
`;

function withWorkspace<const T extends Record<string, string>>(
  entry: string,
  files: T,
) {
  return {
    ...files,
    'app.config.ts': files['app.config.ts'] ?? APP_CONFIG,
    'main.ts': `import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/${entry}';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch(console.error);
`,
    'workspace.md': `# Angular challenge starter

Use an Angular 22 standalone workspace. Put main.ts in src/ and the other
TypeScript/template files in src/app/. Use <app-root></app-root> in index.html.
The component structure and bootstrap are provided; complete the TODOs using
the challenge requirements and acceptance checklist.

Install matching @angular/material and @angular/cdk for the modal exercise.
HTTP exercises use their documented /api endpoints or HttpClient testing mocks.
Validate the completed exercise in that Angular workspace.
`,
  };
}

export const ANGULAR_STARTERS = {
  'build-a-registration-form': withWorkspace('app', {
    'app.ts': `import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormField],
  templateUrl: './app.html',
})
export class App {
  readonly values = signal({ name: '', email: '', password: '' });
  readonly fields = form(this.values);
  readonly saved = signal(false);

  // TODO: Add required/email validation to the form schema.
  save(): void {
    // TODO: Validate the form and show submission feedback.
  }
}
`,
    'app.html': `<form>
  <label>
    Name
    <input [formField]="fields.name" />
  </label>
  <!-- TODO: Add email/password controls and validation messages. -->
  <button type="button" (click)="save()">Register</button>
  <!-- TODO: Render accessible submission feedback. -->
</form>
`,
  }),
  'password-confirmation-validator': withWorkspace('app', {
    'validator.ts': `import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordMatch(
  control: AbstractControl,
): ValidationErrors | null {
  // TODO: Compare password and confirm without changing their values.
  throw new Error('Not implemented');
}
`,
    'app.ts': `import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="group" (ngSubmit)="submit()">
      <label
        >Password<input type="password" formControlName="password"
      /></label>
      <label
        >Confirm<input type="password" formControlName="confirm"
      /></label>
      <!-- TODO: Display the cross-field validation error. -->
      <button type="submit">Validate</button>
    </form>
  \`,
})
export class App {
  readonly group = new FormGroup({
    password: new FormControl('', { nonNullable: true }),
    confirm: new FormControl('', { nonNullable: true }),
  });
  readonly saved = signal(false);

  // TODO: Import passwordMatch and attach it as a group validator.
  submit(): void {
    // TODO: Handle a valid submission and display feedback.
  }
}
`,
    'validator.spec.ts': `import { describe, it } from 'vitest';

describe('passwordMatch', () => {
  it.todo('accepts matching passwords');
  it.todo('reports mismatched passwords');
  it.todo('preserves the original control values');
});
`,
  }),
  'consume-and-display-api-data': withWorkspace('app', {
    'app.ts': `import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Item {
  id: number;
  name: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <button type="button" (click)="load()">Load items</button>
    <!-- TODO: Render loading, error, empty and success states. -->
  \`,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly items = signal<Item[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');

  async load(): Promise<void> {
    // TODO: Fetch /api/items and handle errors and loading cleanup.
  }
}
`,
  }),
  'search-autocomplete': withWorkspace('search', {
    'search.ts': `import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

interface Suggestion {
  id: string;
  name: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <label>Search<input (input)="change($event)" /></label>
    <!-- TODO: Render selectable suggestions and request feedback. -->
    <p>Selected: {{ selected() }}</p>
  \`,
})
export class App {
  private readonly http = inject(HttpClient);
  private readonly queries = new Subject<string>();
  readonly suggestions = signal<Suggestion[]>([]);
  readonly selected = signal('');

  // TODO: Compose a debounced query stream that cancels stale requests.
  change(event: Event): void {
    // TODO: Read the input and publish the query.
  }
}
`,
  }),
  'dynamic-table-with-totals': withWorkspace('cart', {
    'cart.ts': `import { Component, computed, signal } from '@angular/core';

interface Row {
  id: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './table.html',
})
export class App {
  readonly rows = signal<Row[]>([]);
  readonly total = computed<number>(() => {
    // TODO: Derive the total from the current rows.
    return 0;
  });

  add(): void {
    // TODO: Append a row with a stable ID.
  }

  update(id: string, event: Event): void {
    // TODO: Validate and update the requested quantity immutably.
  }

  remove(id: string): void {
    // TODO: Remove the row with this ID.
  }
}
`,
    'table.html': `<button type="button" (click)="add()">Add row</button>
<table>
  <caption>
    Shopping cart
  </caption>
  <thead>
    <tr>
      <th>Price</th>
      <th>Quantity</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    <!-- TODO: Render rows with editable quantities and remove buttons. -->
  </tbody>
</table>
<p>Total: {{ total() }}</p>
`,
  }),
  'parallel-http-requests-with-forkjoin': withWorkspace('load', {
    'load.ts': `import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Profile {
  id: string;
  name: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <button type="button" (click)="load()">Load resources</button>
    <!-- TODO: Render loading/error feedback and both resources. -->
  \`,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly profile = signal<Profile | null>(null);
  readonly permissions = signal<string[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');

  load(): void {
    // TODO: Combine /api/profile and /api/permissions with forkJoin.
    // TODO: Handle errors, component teardown and loading cleanup.
  }
}
`,
  }),
  'shopping-cart-with-signals': withWorkspace('app', {
    'cart.ts': `import { Injectable, computed, signal } from '@angular/core';

export interface CartItem {
  id: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartState {
  private readonly value = signal<CartItem[]>([]);
  readonly items = this.value.asReadonly();
  readonly total = computed<number>(() => {
    // TODO: Derive the total from the canonical cart state.
    return 0;
  });

  add(item: CartItem): void {
    // TODO: Add or merge an item without mutating existing state.
  }

  remove(id: string): void {
    // TODO: Remove the item with this ID.
  }
}
`,
    'app.ts': `import { Component, inject } from '@angular/core';
import { CartItem, CartState } from './cart';

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <button type="button" (click)="cart.add(book)">Add book</button>
    <!-- TODO: Render cart items and their remove actions. -->
    <p>Total: {{ cart.total() }}</p>
  \`,
})
export class App {
  readonly cart = inject(CartState);
  readonly book: CartItem = { id: 'book', price: 20, quantity: 1 };
}
`,
  }),
  'shared-component-state': withWorkspace('state', {
    'state.ts': `import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable()
export class SelectionState {
  private readonly value = signal<string | null>(null);
  readonly selected = this.value.asReadonly();

  select(id: string | null): void {
    // TODO: Update the shared selection through this public action.
  }
}

@Component({
  selector: 'item-list',
  standalone: true,
  template: \`
    <!-- TODO: Add controls that select an item through the shared state. -->
  \`,
})
export class ItemList {
  readonly state = inject(SelectionState);
}

@Component({
  selector: 'item-details',
  standalone: true,
  template: \`
    <!-- TODO: Display the selected item and add a clear action. -->
  \`,
})
export class ItemDetails {
  readonly state = inject(SelectionState);
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemList, ItemDetails],
  providers: [SelectionState],
  template: \`<item-list /><item-details />\`,
})
export class App {}
`,
  }),
  'http-authentication-interceptor': withWorkspace('app', {
    'auth.interceptor.ts': `import { Injectable, signal } from '@angular/core';
import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthState {
  readonly token = signal<string | null>(null);
}

export const authInterceptor: HttpInterceptorFn = (
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  // TODO: Attach a token only to the intended API origin.
  // TODO: Preserve immutable requests and forward them to next.
  throw new Error('Not implemented');
};
`,
    'app.ts': `import { Component, inject } from '@angular/core';
import { AuthState } from './auth.interceptor';

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <h1>Authentication interceptor</h1>
    <!-- TODO: Demonstrate a request using the configured interceptor. -->
  \`,
})
export class App {
  readonly auth = inject(AuthState);
}
`,
    'app.config.ts': `import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withInterceptors([authInterceptor]))],
};
`,
  }),
  'pagination-and-sorting': withWorkspace('query', {
    'query.ts': `import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Item {
  id: string;
  name: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <label>
      Sort
      <select [value]="sort()" (change)="setSort($event)">
        <option value="name:asc">Name ascending</option>
        <option value="name:desc">Name descending</option>
      </select>
    </label>
    <!-- TODO: Add page controls, results and request feedback. -->
  \`,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly page = signal(0);
  readonly pageSize = signal(20);
  readonly sort = signal('name:asc');
  readonly items = signal<Item[]>([]);

  // TODO: Derive one query source and cancel stale requests.
  setSort(event: Event): void {
    // TODO: Update sorting and reset pagination consistently.
  }
}
`,
  }),
  'loading-error-and-empty-states': withWorkspace('state', {
    'state.ts': `import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Item {
  id: string;
  name: string;
}

type LoadState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; data: Item[] };

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './view.html',
})
export class App {
  private readonly http = inject(HttpClient);
  readonly state = signal<LoadState>({ kind: 'idle' });

  load(): void {
    // TODO: Transition through loading, ready and error states.
    // TODO: Prevent overlapping requests and clean up on destruction.
  }
}
`,
    'view.html': `<button type="button" (click)="load()">Load items</button>
<!-- TODO: Render exactly one state at a time. -->
<!-- TODO: Distinguish an empty successful response from a failure. -->
`,
  }),
  'implement-a-custom-pipe': withWorkspace('app', {
    'initials.pipe.ts': `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials', standalone: true, pure: true })
export class InitialsPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    // TODO: Format initials and handle null, empty and whitespace input.
    return '';
  }
}
`,
    'app.ts': `import { Component, signal } from '@angular/core';
import { InitialsPipe } from './initials.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InitialsPipe],
  template: \`
    <h1>Initials formatter</h1>
    <p>{{ name() | initials }}</p>
    <!-- TODO: Add examples for empty and null values. -->
  \`,
})
export class App {
  readonly name = signal<string | null>('Ada Lovelace');
}
`,
  }),
  'build-a-reusable-modal': withWorkspace('modal', {
    'modal.ts': `import { Component, inject, signal } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';

@Component({
  selector: 'lab-modal',
  standalone: true,
  imports: [MatDialogModule],
  template: \`
    <h2 mat-dialog-title>{{ title }}</h2>
    <mat-dialog-content>
      <!-- TODO: Add the dialog content. -->
    </mat-dialog-content>
    <!-- TODO: Add confirm/cancel actions that close with a typed result. -->
  \`,
})
export class Modal {
  readonly title = inject<string>(MAT_DIALOG_DATA);
  readonly ref = inject(MatDialogRef<Modal, boolean>);

  close(confirmed: boolean): void {
    // TODO: Return the user's response to the caller.
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <button type="button" (click)="open()">Open details</button>
    <p role="status">{{ message() }}</p>
  \`,
})
export class App {
  private readonly dialog = inject(MatDialog);
  readonly message = signal('');

  open(): void {
    // TODO: Open Modal with data and process its close result.
    // TODO: Ensure keyboard support and focus restoration.
  }
}
`,
  }),
  'build-a-tabs-component': withWorkspace('tabs', {
    'tabs.ts': `import { Component, signal } from '@angular/core';

interface Tab {
  id: string;
  label: string;
  content: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <div role="tablist" aria-label="Study topics">
      @for (tab of tabs; track tab.id; let i = $index) {
        <button type="button" (click)="select(i)" (keydown)="key($event, i)">
          {{ tab.label }}
        </button>
      }
    </div>
    <!-- TODO: Connect tabs to panels with IDs, ARIA state and focus. -->
  \`,
})
export class App {
  readonly active = signal(0);
  readonly tabs: readonly Tab[] = [
    { id: 'js', label: 'JavaScript', content: 'Explain lexical scope.' },
    { id: 'angular', label: 'Angular', content: 'Explain computed state.' },
    { id: 'rxjs', label: 'RxJS', content: 'Explain cancellation.' },
  ];

  select(index: number): void {
    // TODO: Activate exactly one tab and its panel.
  }

  key(event: KeyboardEvent, index: number): void {
    // TODO: Handle ArrowLeft/ArrowRight/Home/End and move focus.
  }
}
`,
  }),
  'build-an-accessible-dropdown': withWorkspace('app', {
    'dropdown.ts': `import { Component, input, model } from '@angular/core';

export interface RoleOption {
  id: string;
  label: string;
}

@Component({
  selector: 'role-picker',
  standalone: true,
  templateUrl: './dropdown.html',
})
export class RolePicker {
  readonly options = input.required<readonly RoleOption[]>();
  readonly selected = model('');

  change(event: Event): void {
    // TODO: Update the controlled selection from the native select.
  }
}
`,
    'dropdown.html': `<label>
  Role
  <select [value]="selected()" (change)="change($event)">
    <option value="">Choose a role</option>
    <!-- TODO: Render options with stable IDs and visible labels. -->
  </select>
</label>
`,
    'app.ts': `import { Component, signal } from '@angular/core';
import { RoleOption, RolePicker } from './dropdown';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RolePicker],
  template: \`
    <role-picker [options]="roles" [(selected)]="role" />
    <p>Selected: {{ role() || 'None' }}</p>
  \`,
})
export class App {
  readonly role = signal('');
  readonly roles: readonly RoleOption[] = [
    { id: 'reader', label: 'Reader' },
    { id: 'editor', label: 'Editor' },
  ];
}
`,
  }),
} satisfies Readonly<Record<string, NonNullable<CodingChallenge['files']>>>;
