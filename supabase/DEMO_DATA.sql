-- Optional: creates a fresh synthetic challenge and returns a private access code.
-- Copy both returned values to a private note. Never use real candidate data.
with seed as (
 select gen_random_uuid() as id, replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','') as code
), ch as (
 insert into public.challenges(id,title,industry,instructions,expected_output,rubric_criteria,employer_key_hash)
 select id,'Reply to a late delivery complaint','Customer service: support assistant',
 'An order arrived two days late. Offer a 15% discount on the next order or a full return. Reply respectfully. / آرڈر دو دن تاخیر سے پہنچا۔ مناسب جواب دیں۔',
 'A reply in Urdu or English.',
 '[{"id":"c1","label":"Acknowledges the concern"},{"id":"c2","label":"Responds respectfully"},{"id":"c3","label":"Offers an accurate next step"}]'::jsonb,
 encode(sha256(convert_to(code,'UTF8')),'hex') from seed returning id
), sub as (
 insert into public.submissions(challenge_id,candidate_label,response)
 select id,'Sample 001','I am sorry your order arrived late. We can arrange a full return or offer a 15% discount on your next order. Please tell us which option you prefer.' from ch returning id
)
select seed.id as challenge_id,seed.code as private_access_code,sub.id as sample_submission_id from seed cross join sub;
