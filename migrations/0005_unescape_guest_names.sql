-- 招待者名は「保存時にHTMLエスケープ」をやめ、入力のまま保存して表示時にエスケープする
-- (画面側でもエスケープするため、二重になって "&amp;" などがそのまま見えていた)。
-- 保存済みの招待者名を元の文字に戻す。&amp; は他の置換を壊さないよう最後に戻す。
UPDATE tickets
SET guest_name = replace(replace(replace(replace(replace(guest_name,
      '&lt;', '<'), '&gt;', '>'), '&quot;', '"'), '&#x27;', ''''), '&amp;', '&')
WHERE guest_name LIKE '%&%;%';
