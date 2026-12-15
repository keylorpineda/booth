import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Controller, useForm } from 'react-hook-form';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { OptionCards } from './option-cards';

const zones = [
  { value: 'north', title: 'North' },
  { value: 'south', title: 'South' },
];

/** A form whose only field is a required option group, as in checkout. */
function ZoneForm({ initial = '' }: { initial?: string }) {
  const form = useForm({ defaultValues: { zone: initial } });
  return (
    <form onSubmit={(event) => void form.handleSubmit(() => undefined)(event)}>
      <Controller
        control={form.control}
        name="zone"
        rules={{ required: true, validate: (value) => value !== 'south' }}
        render={({ field }) => (
          <OptionCards
            ref={field.ref}
            name="zone"
            label="Zone"
            options={zones}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />
      <button type="submit">Place order</button>
    </form>
  );
}

describe('OptionCards', () => {
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    scrollIntoView.mockClear();
    Element.prototype.scrollIntoView = scrollIntoView;
    // Radix measures the radios; jsdom has no ResizeObserver.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  it('takes the focus to the first card when the form fails with nothing chosen', async () => {
    render(<ZoneForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'North' })).toHaveFocus();
    });
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'center' });
  });

  it('takes the focus to the chosen card when that choice is the invalid one', async () => {
    render(<ZoneForm initial="south" />);
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'South' })).toHaveFocus();
    });
  });
});
