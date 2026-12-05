-- Pandoc filter for the handbook as a Word file (.docx).
--
-- The handbook's folds are HTML (<details> and <summary>), which a Word
-- file cannot open and close. Pandoc would drop the HTML and with it the
-- fold's title, so the text inside would run on without telling what it
-- is. Here every fold is open, and its title becomes a bold line above
-- its text.

function RawBlock(el)
  if el.format ~= 'html' then
    return nil
  end
  local title = el.text:match('<summary>(.-)</summary>')
  if title then
    return pandoc.Para({ pandoc.Strong(pandoc.read(title, 'markdown').blocks[1].content) })
  end
  if el.text:match('^%s*</?details>%s*$') then
    return {}
  end
  return nil
end
