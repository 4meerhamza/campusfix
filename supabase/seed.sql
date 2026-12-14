-- OPTIONAL demo data. Run AFTER creating at least one student account.
-- Attaches demo issues to the first profile in the table.
insert into public.issues (issue_code, reporter_id, title, description, category, location, priority, status)
select v.code, p.id, v.title, v.descr, v.cat, v.loc, v.pri, v.st
from (select id from public.profiles order by created_at limit 1) p
cross join (values
  ('CF-DEMO-0001','Projector not turning on','The projector in the lecture hall does not power on even after restart.','Classroom','Block B, Room 204','High','In Progress'),
  ('CF-DEMO-0002','Wi-Fi drops every hour','Internet disconnects in the library reading room repeatedly.','Internet','Central Library, Level 2','Critical','Pending'),
  ('CF-DEMO-0003','Leaking tap in washroom','Water drips constantly from the sink tap.','Water','Admin Block, Ground Floor','Medium','Resolved'),
  ('CF-DEMO-0004','Broken chair','One chair has a loose leg and is unsafe to sit on.','Furniture','Block A, Room 110','Low','Pending')
) as v(code, title, descr, cat, loc, pri, st)
on conflict (issue_code) do nothing;
