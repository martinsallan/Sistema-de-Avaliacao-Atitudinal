-- Registros fictícios de src/lib/data/students.ts.
insert into public.students
  (id, name, email, classroom_id, registration, status, created_at, updated_at)
values
  ('15bec025-2ef0-440c-bada-fb51e3b98970', 'Alice Nogueira', 'alice.nogueira@example.com', '86e353b8-a7b2-4a3a-b223-498aeab0cf56', '20260001', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('b2d0d3b1-62b0-4a75-9958-d1c831d93179', 'Bernardo Alves', 'bernardo.alves@example.com', '86e353b8-a7b2-4a3a-b223-498aeab0cf56', '20260002', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('77dd6fd3-0751-47b8-8edf-05b41d8a9e7f', 'Clara Mendes', 'clara.mendes@example.com', '86e353b8-a7b2-4a3a-b223-498aeab0cf56', '20260003', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('dc692ccb-d13a-4797-8bc5-8cae879ce39a', 'Daniel Ribeiro', 'daniel.ribeiro@example.com', '86e353b8-a7b2-4a3a-b223-498aeab0cf56', '20260004', 'inactive', '2026-02-02T12:00:00Z', '2026-04-15T12:00:00Z'),
  ('dc112dce-fc4f-452d-840b-61ccfb3854f2', 'Elisa Teixeira', 'elisa.teixeira@example.com', '86e353b8-a7b2-4a3a-b223-498aeab0cf56', '20260005', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('b4cf23ef-11d9-4a39-ab5e-409a6745eb41', 'Felipe Duarte', 'felipe.duarte@example.com', '1c939d5a-6d36-41df-84d3-72077f9eab69', '20260006', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('49ea0cc5-9149-4ce9-a26c-fa13d088fec0', 'Helena Barros', 'helena.barros@example.com', '1c939d5a-6d36-41df-84d3-72077f9eab69', '20260007', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('88170adc-5542-439f-93e5-81527a0f70fe', 'Igor Campos', 'igor.campos@example.com', '1c939d5a-6d36-41df-84d3-72077f9eab69', '20260008', 'transferred', '2026-02-02T12:00:00Z', '2026-07-20T12:00:00Z'),
  ('3aa6daf4-ecfd-4641-a187-befa17ec19ad', 'Júlia Castro', 'julia.castro@example.com', '1c939d5a-6d36-41df-84d3-72077f9eab69', '20260009', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('8c2fc423-75d2-4f94-b967-79bc8ea3c501', 'Lucas Freitas', 'lucas.freitas@example.com', '1c939d5a-6d36-41df-84d3-72077f9eab69', '20260010', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('f39f873c-fc34-49a8-a763-03eff673710c', 'Manuela Rocha', 'manuela.rocha@example.com', 'f44407fd-144b-4263-ba13-056bb4b64f88', '20260011', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('be1f5ecf-dd01-4302-8458-f545d5c9540a', 'Nicolas Azevedo', 'nicolas.azevedo@example.com', 'f44407fd-144b-4263-ba13-056bb4b64f88', '20260012', 'inactive', '2026-02-02T12:00:00Z', '2026-04-15T12:00:00Z'),
  ('23ccc55f-f1fb-49ad-92c7-6695b9644be8', 'Olívia Pinto', 'olivia.pinto@example.com', 'f44407fd-144b-4263-ba13-056bb4b64f88', '20260013', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z'),
  ('8925c952-1924-47da-8672-28cad9beede9', 'Rafael Martins', 'rafael.martins@example.com', 'f44407fd-144b-4263-ba13-056bb4b64f88', '20260014', 'transferred', '2026-02-02T12:00:00Z', '2026-07-20T12:00:00Z'),
  ('8165988c-e98a-4329-aa02-bb7de89d0c6d', 'Sofia Moraes', 'sofia.moraes@example.com', 'f44407fd-144b-4263-ba13-056bb4b64f88', '20260015', 'active', '2026-02-02T12:00:00Z', '2026-02-02T12:00:00Z')
on conflict (id) do nothing;
